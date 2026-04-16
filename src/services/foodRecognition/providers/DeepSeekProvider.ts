// src/services/foodRecognition/providers/DeepSeekProvider.ts
import { BaseLLMProvider } from './BaseLLMProvider';
import { RecognitionResult } from '../types';
import { parseRecognitionResults } from '../utils/imageConverter';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';

export default class DeepSeekProvider extends BaseLLMProvider {
  readonly name = 'DeepSeek AI';
  readonly id = 'deepseek';
  readonly requiresApiKey = true;
  readonly supportedPlatforms: ('ios' | 'android' | 'web')[] = [
    'ios',
    'android',
    'web',
  ];

  protected apiUrl = DEEPSEEK_API_URL;
  protected model = 'deepseek-vl';
  protected defaultTemperature = 0.1;

  constructor(apiKey: string) {
    super(apiKey);
  }

  protected createRequestBody(base64Image: string): any {
    // DeepSeek视觉模型可能使用与OpenAI相同的格式，但需要验证
    // 如果API返回错误，可能需要调整此格式
    const messages = this.createVisionMessage(base64Image);
    return this.createCompletionRequest(messages, 1000);
  }

  protected createSuggestionRequestBody(query: string): any {
    const suggestionPrompt = `请列出5个与"${query}"相关的常见食物名称，用逗号分隔，只返回食物名称，不要其他内容。例如：苹果,香蕉,橙子`;

    const messages = [
      {
        role: 'user',
        content: suggestionPrompt,
      },
    ];

    return {
      model: 'deepseek-chat',
      messages,
      max_tokens: 100,
      temperature: 0.3,
      stream: false,
    };
  }

  protected parseResponse(data: any): RecognitionResult[] {
    try {
      const content = data.choices?.[0]?.message?.content || '[]';
      return parseRecognitionResults(content);
    } catch (error) {
      console.error('Parse DeepSeek response error:', error);
      return [];
    }
  }

  protected parseSuggestionResponse(data: any): string[] {
    try {
      const content = data.choices?.[0]?.message?.content || '';
      return content
        .split(/[,，、]/)
        .map((s: string) => s.trim())
        .filter(Boolean)
        .slice(0, 5);
    } catch (error) {
      console.error('Parse DeepSeek suggestions error:', error);
      return [];
    }
  }

  protected getAdditionalHeaders(): Record<string, string> {
    // DeepSeek使用标准的Bearer token格式
    return {};
  }
}
