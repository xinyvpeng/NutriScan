import { BaseLLMProvider } from './BaseLLMProvider';
import { RecognitionResult } from '../types';
import { parseRecognitionResults } from '../utils/imageConverter';
import { RecognitionError } from '../../../utils/errors';

const QWEN_API_URL =
  'https://dashscope.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation';

export default class QwenProvider extends BaseLLMProvider {
  readonly name = '阿里通义千问';
  readonly id = 'qwen';
  readonly requiresApiKey = true;
  readonly supportedPlatforms: ('ios' | 'android' | 'web')[] = [
    'ios',
    'android',
    'web',
  ];

  protected apiUrl = QWEN_API_URL;
  protected model = 'qwen-vl-max';
  protected defaultTemperature = 0.1;

  constructor(apiKey: string) {
    super(apiKey);
  }

  protected createRequestBody(base64Image: string): any {
    const prompt = `请识别这张图片中的食物，并返回JSON格式的结果。

要求：
1. 返回数组格式：[{"name": "食物名称", "confidence": 0.95, "category": "分类"}]
2. confidence 是置信度，范围 0-1
3. category 使用以下分类之一：fruits, vegetables, grains, protein, dairy, snacks, drinks, other
4. 如果无法识别，返回空数组 []
5. 只返回JSON，不要其他内容

示例：
[{"name": "苹果", "confidence": 0.95, "category": "fruits"}, {"name": "面包", "confidence": 0.85, "category": "grains"}]`;

    return {
      model: this.model,
      input: {
        messages: [
          {
            role: 'user',
            content: [
              {
                text: prompt,
              },
              {
                image: `data:image/jpeg;base64,${base64Image}`,
              },
            ],
          },
        ],
      },
      parameters: {
        max_tokens: 1000,
        temperature: this.defaultTemperature,
      },
    };
  }

  protected createSuggestionRequestBody(query: string): any {
    const suggestionPrompt = `请列出5个与"${query}"相关的常见食物名称，用逗号分隔，只返回食物名称，不要其他内容。例如：苹果,香蕉,橙子`;

    return {
      model: 'qwen-max',
      input: {
        messages: [
          {
            role: 'user',
            content: [
              {
                text: suggestionPrompt,
              },
            ],
          },
        ],
      },
      parameters: {
        max_tokens: 100,
        temperature: 0.3,
      },
    };
  }

  protected parseResponse(data: any): RecognitionResult[] {
    try {
      const content = data.output?.choices?.[0]?.message?.content || '[]';
      return parseRecognitionResults(content);
    } catch (error) {
      console.error('Parse Qwen response error:', error);
      return [];
    }
  }

  protected parseSuggestionResponse(data: any): string[] {
    try {
      const content = data.output?.choices?.[0]?.message?.content || '';
      return content
        .split(/[,，、]/)
        .map((s: string) => s.trim())
        .filter(Boolean)
        .slice(0, 5);
    } catch (error) {
      console.error('Parse Qwen suggestions error:', error);
      return [];
    }
  }

  protected getAdditionalHeaders(): Record<string, string> {
    return {
      Authorization: `Bearer ${this.apiKey}`,
    };
  }

  protected async handleApiErrorResponse(response: Response): Promise<void> {
    const errorText = await response.text();
    console.error(`${this.name} API error ${response.status}:`, errorText);

    if (response.status === 401) {
      throw new RecognitionError(`${this.name} API密钥无效或过期`, 'auth');
    } else if (response.status === 429) {
      throw new RecognitionError(
        `${this.name}请求频率超限，请稍后重试`,
        'rate_limit',
      );
    } else if (response.status === 403) {
      throw new RecognitionError(`${this.name}服务权限不足`, 'quota_exceeded');
    } else if (response.status >= 500) {
      throw new RecognitionError(
        `${this.name}服务暂时不可用`,
        'service_unavailable',
      );
    } else {
      throw new RecognitionError(
        `${this.name} API返回错误: HTTP ${response.status}`,
        'api',
      );
    }
  }
}
