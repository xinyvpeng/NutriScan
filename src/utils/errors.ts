export class RecognitionError extends Error {
  constructor(
    message: string,
    public readonly code: 'network' | 'auth' | 'api' | 'validation'
  ) {
    super(message);
    this.name = 'RecognitionError';
  }
}