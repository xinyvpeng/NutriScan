// src/services/foodRecognition/providers/MiMoProvider.ts
import { FoodRecognitionProvider, RecognitionResult } from '../types';
import { RecognitionError } from '../../../utils/errors';

// MiMo API 端点配置说明：
// 1. 从小米开发者平台（https://dev.mi.com）申请 MiMo API 权限
// 2. 获取真实的 API 端点（例如：https://api.mi.com/mimo/v1/vision）
// 3. 将下面的 MIMO_API_URL 替换为真实端点
// 注意：如果未配置真实端点，API 调用将失败并返回服务器错误
const MIMO_API_URL = 'https://api.example.com/mimo/v1/vision';

export default class MiMoProvider implements FoodRecognitionProvider {
  readonly name = '小米 MiMo';
  readonly id = 'mimo';
  readonly requiresApiKey = true;
  readonly supportedPlatforms: ('ios' | 'android' | 'web')[] = [
    'ios',
    'android',
    'web',
  ];

  private apiKey: string;
  private baseUrl: string;

  constructor(apiKey: string, baseUrl?: string) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl || MIMO_API_URL;
  }

  async recognize(imageUri: string): Promise<RecognitionResult[]> {
    if (!this.apiKey) {
      throw new RecognitionError('MiMo API Key 未配置', 'auth');
    }

    // 提示：如果需要配置真实端点，请从小米开发者平台获取并更新 MIMO_API_URL 常量
    if (this.baseUrl.includes('api.example.com')) {
      console.warn(
        'MiMo API 使用示例端点，实际使用时请从小米开发者平台获取真实API端点并更新 MIMO_API_URL。',
      );
      // 继续尝试调用，但很可能会失败
    }

    // 添加请求超时控制（10秒）
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      // 将图片转换为 base64
      const base64Image = await this.convertImageToBase64(imageUri);

      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
          'User-Agent': 'NutriScan/1.0.0',
        },
        body: JSON.stringify({
          model: 'mimo-vision',
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'text',
                  text: this.getPrompt(),
                },
                {
                  type: 'image_url',
                  image_url: {
                    url: `data:image/jpeg;base64,${base64Image}`,
                    detail: 'high',
                  },
                },
              ],
            },
          ],
          max_tokens: 1000,
          temperature: 0.1,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`MiMo API error ${response.status}:`, errorText);

        if (response.status === 401) {
          throw new RecognitionError('API密钥无效或过期', 'auth');
        } else if (response.status === 429) {
          throw new RecognitionError('请求频率超限，请稍后重试', 'rate_limit');
        } else if (response.status >= 500) {
          throw new RecognitionError(
            'MiMo服务暂时不可用',
            'service_unavailable',
          );
        } else {
          throw new RecognitionError(
            `MiMo API返回错误: HTTP ${response.status}`,
            'api',
          );
        }
      }

      const data = await response.json();
      return this.parseResponse(data);
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof RecognitionError) {
        throw error;
      }

      if (error instanceof Error && error.name === 'AbortError') {
        throw new RecognitionError('MiMo请求超时', 'timeout');
      }

      console.error('MiMo recognition error:', error);
      throw new RecognitionError(
        `MiMo识别失败: ${error instanceof Error ? error.message : '未知错误'}`,
        'api',
      );
    }
  }

  async getSuggestions(query: string): Promise<string[]> {
    if (!query || !this.apiKey) {
      return [];
    }

    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: 'mimo',
          messages: [
            {
              role: 'user',
              content: `请列出5个与"${query}"相关的常见食物名称，用逗号分隔，只返回食物名称，不要其他内容。例如：苹果,香蕉,橙子`,
            },
          ],
          max_tokens: 100,
          temperature: 0.3,
        }),
      });

      if (!response.ok) {
        return [];
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content || '';
      return content
        .split(/[,，、]/)
        .map((s: string) => s.trim())
        .filter(Boolean)
        .slice(0, 5);
    } catch (error) {
      console.error('MiMo suggestions error:', error);
      return [];
    }
  }

  private getPrompt(): string {
    return `请识别这张图片中的食物，并返回JSON格式的结果。
    
要求：
1. 返回数组格式：[{"name": "食物名称", "confidence": 0.95, "category": "分类"}]
2. confidence 是置信度，范围 0-1
3. category 使用以下分类之一：fruits, vegetables, grains, protein, dairy, snacks, drinks, other
4. 如果无法识别，返回空数组 []
5. 只返回JSON，不要其他内容

示例：
[{"name": "苹果", "confidence": 0.95, "category": "fruits"}, {"name": "面包", "confidence": 0.85, "category": "grains"}]`;
  }

  private parseResponse(data: any): RecognitionResult[] {
    try {
      const content = data.choices?.[0]?.message?.content || '[]';

      // 尝试提取 JSON
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        return [];
      }

      const results = JSON.parse(jsonMatch[0]);

      if (!Array.isArray(results)) {
        return [];
      }

      return results
        .filter((item: any) => item.name && typeof item.confidence === 'number')
        .map((item: any) => ({
          name: item.name,
          confidence: Math.min(1, Math.max(0, item.confidence)),
          category: item.category || 'other',
        }))
        .sort(
          (a: RecognitionResult, b: RecognitionResult) =>
            b.confidence - a.confidence,
        );
    } catch (error) {
      console.error('Parse MiMo response error:', error);
      return [];
    }
  }

  private async convertImageToBase64(imageUri: string): Promise<string> {
    try {
      // 如果已经是 base64 格式，直接返回
      if (imageUri.startsWith('data:')) {
        return imageUri.split(',')[1];
      }

      // 如果是本地文件 URI，读取并转换
      const response = await fetch(imageUri);
      const blob = await response.blob();

      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64 = reader.result as string;
          resolve(base64.split(',')[1]);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      throw new RecognitionError('无法读取图片文件', 'invalid_input');
    }
  }
}
