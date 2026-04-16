import { RecognitionError } from '../../../utils/errors';

/**
 * Convert image URI to base64 string
 * Supports both data URLs and local file URIs
 */
export async function convertImageToBase64(imageUri: string): Promise<string> {
  try {
    // If already base64 format, extract and return
    if (imageUri.startsWith('data:')) {
      return imageUri.split(',')[1];
    }

    // For local file URI, read and convert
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
    console.error('Image conversion error:', error);
    throw new RecognitionError('无法读取图片文件', 'invalid_input');
  }
}

/**
 * Create a vision prompt for food recognition
 * Consistent across all LLM providers
 */
export function createFoodRecognitionPrompt(): string {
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

/**
 * Parse recognition results from JSON response
 * Handles various response formats and validates data
 */
export function parseRecognitionResults(content: string): RecognitionResult[] {
  try {
    // Try to extract JSON from content
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      return [];
    }

    const results = JSON.parse(jsonMatch[0]);

    if (!Array.isArray(results)) {
      return [];
    }

    // Filter and validate results
    return results
      .filter((item: any) => item.name && typeof item.confidence === 'number')
      .map((item: any) => ({
        name: item.name,
        confidence: Math.min(1, Math.max(0, item.confidence)),
        category: item.category || 'other',
      }))
      .sort((a, b) => b.confidence - a.confidence);
  } catch (error) {
    console.error('Parse recognition results error:', error);
    return [];
  }
}

/**
 * Generic error handler for API calls
 */
export function handleApiError(
  error: any,
  providerName: string,
): RecognitionError {
  if (error instanceof RecognitionError) {
    return error;
  }

  if (error instanceof Error && error.name === 'AbortError') {
    return new RecognitionError(`${providerName}请求超时`, 'timeout');
  }

  console.error(`${providerName} recognition error:`, error);
  return new RecognitionError(
    `${providerName}识别失败: ${
      error instanceof Error ? error.message : '未知错误'
    }`,
    'api',
  );
}

/**
 * Create standardized API request options
 */
export function createApiRequestOptions(
  apiKey: string,
  additionalHeaders: Record<string, string> = {},
): {
  headers: Record<string, string>;
  signal: AbortSignal;
  timeoutId: number;
} {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'User-Agent': 'NutriScan/1.0.0',
    ...additionalHeaders,
  };

  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  return {
    headers,
    signal: controller.signal,
    timeoutId,
  };
}

interface RecognitionResult {
  name: string;
  confidence: number;
  category: string;
}
