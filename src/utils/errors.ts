export class RecognitionError extends Error {
  constructor(
    message: string,
    public readonly code: 'network' | 'auth' | 'api' | 'validation' | 'timeout' | 'quota_exceeded' | 'invalid_input' | 'unknown' | 'rate_limit' | 'service_unavailable' | 'unsupported_image' | 'model_error'
  ) {
    super(message);
    this.name = 'RecognitionError';
  }
}
