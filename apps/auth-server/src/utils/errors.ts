/**
 * Custom Error Class
 * 
 * Simple error class that includes HTTP status code.
 * Used throughout the application.
 */
export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public errorCode?: string  // Optional error code for OAuth errors
  ) {
    super(message);
    this.name = "AppError";
    Error.captureStackTrace(this, this.constructor);
  }
}
