import { FoodRecognitionProvider, RecognitionResult } from '../types';
import { RecognitionError } from '../../../utils/errors';
import {
  convertImageToBase64,
  createFoodRecognitionPrompt,
  handleApiError,
  createApiRequestOptions,
} from '../utils/imageConverter';

export abstract class BaseLLMProvider implements FoodRecognitionProvider {
  abstract readonly name: string;
  abstract readonly id: string;
  abstract readonly requiresApiKey: boolean;
  abstract readonly supportedPlatforms: ('ios' | 'android' | 'web')[];

  protected abstract apiUrl: string;
  protected abstract model: string;
  protected abstract defaultTemperature: number;

  protected apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async recognize(imageUri: string): Promise<RecognitionResult[]> {
    if (this.requiresApiKey && !this.apiKey) {
      throw new RecognitionError(`${this.name} API Key 未配置`, 'auth');
    }

    const { headers, signal, timeoutId } = createApiRequestOptions(
      this.apiKey,
      this.getAdditionalHeaders(),
    );

    try {
      // Convert image to base64
      const base64Image = await convertImageToBase64(imageUri);

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(this.createRequestBody(base64Image)),
        signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        await this.handleApiErrorResponse(response);
      }

      const data = await response.json();
      return this.parseResponse(data);
    } catch (error) {
      clearTimeout(timeoutId);
      throw handleApiError(error, this.name);
    }
  }

  async getSuggestions(query: string): Promise<string[]> {
    if (!query || !this.apiKey) {
      return [];
    }

    try {
      const { headers, signal, timeoutId } = createApiRequestOptions(
        this.apiKey,
        this.getAdditionalHeaders(),
      );

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(this.createSuggestionRequestBody(query)),
        signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        return [];
      }

      const data = await response.json();
      return this.parseSuggestionResponse(data);
    } catch (error) {
      console.error(`${this.name} suggestions error:`, error);
      return [];
    }
  }

  // Abstract methods that subclasses must implement
  protected abstract createRequestBody(base64Image: string): any;
  protected abstract createSuggestionRequestBody(query: string): any;
  protected abstract parseResponse(data: any): RecognitionResult[];
  protected abstract parseSuggestionResponse(data: any): string[];

  // Optional override methods
  protected getAdditionalHeaders(): Record<string, string> {
    return {};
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

  protected createVisionMessage(base64Image: string): any {
    const prompt = createFoodRecognitionPrompt();
    return [
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: prompt,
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
    ];
  }

  protected createTextMessage(text: string): any {
    return [
      {
        role: 'user',
        content: text,
      },
    ];
  }

  protected createCompletionRequest(
    messages: any[],
    maxTokens: number = 1000,
  ): any {
    return {
      model: this.model,
      messages,
      max_tokens: maxTokens,
      temperature: this.defaultTemperature,
      stream: false,
    };
  }

  protected extractJsonContent(content: string): string {
    // Try to extract JSON from content
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    return jsonMatch ? jsonMatch[0] : '[]';
  }
}
