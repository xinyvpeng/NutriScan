import { BaseLLMProvider } from './BaseLLMProvider';
import { RecognitionResult } from '../types';
import { parseRecognitionResults } from '../utils/imageConverter';

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export default class OpenAIProvider extends BaseLLMProvider {
  readonly name = 'OpenAI GPT-4o';
  readonly id = 'openai';
  readonly requiresApiKey = true;
  readonly supportedPlatforms: ('ios' | 'android' | 'web')[] = [
    'ios',
    'android',
    'web',
  ];

  protected apiUrl = OPENAI_API_URL;
  protected model = 'gpt-4o';
  protected defaultTemperature = 0.1;

  constructor(apiKey: string) {
    super(apiKey);
  }

  protected createRequestBody(base64Image: string): any {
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
      model: 'gpt-4o-mini',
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
      console.error('Parse OpenAI response error:', error);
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
      console.error('Parse OpenAI suggestions error:', error);
      return [];
    }
  }

  protected getAdditionalHeaders(): Record<string, string> {
    // OpenAI uses the standard Bearer token format
    return {};
  }
}
