export class AppError extends Error {
  public code: string;
  public source: string;
  public userMessage: string;
  public recoverable: boolean;

  constructor(
    message: string,
    code: string,
    source: string,
    userMessage?: string,
    recoverable = true
  ) {
    super(message);
    this.code = code;
    this.source = source;
    this.userMessage = userMessage || 'Something went wrong. Please try again.';
    this.recoverable = recoverable;
    this.name = 'AppError';
  }
}

export type ErrorSource = 'storage' | 'network' | 'notification' | 'ai' | 'supabase' | 'user';

export class ErrorHandler {
  private static listeners: Array<(error: AppError) => void> = [];
  private static errorLog: Array<{ error: AppError; timestamp: string }> = [];

  static addListener(listener: (error: AppError) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  static handleError(error: unknown, source: ErrorSource, context?: string) {
    let appError: AppError;

    if (error instanceof AppError) {
      appError = error;
    } else if (error instanceof Error) {
      appError = new AppError(
        error.message,
        'UNKNOWN',
        source,
        'An unexpected error occurred.'
      );
    } else {
      appError = new AppError(
        String(error),
        'UNKNOWN',
        source,
        'An unexpected error occurred.'
      );
    }

    // Log the error
    this.errorLog.push({
      error: appError,
      timestamp: new Date().toISOString(),
    });

    // Keep only last 50 errors
    if (this.errorLog.length > 50) {
      this.errorLog.shift();
    }

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error(`[${appError.source}] ${appError.code}: ${appError.message}`, context);
    }

    // Notify listeners
    this.listeners.forEach(listener => {
      try {
        listener(appError);
      } catch (e) {
        console.error('Error in error listener:', e);
      }
    });

    return appError;
  }

  static getErrorLog() {
    return [...this.errorLog];
  }

  static clearErrorLog() {
    this.errorLog = [];
  }
}

// Safe wrappers for common operations
export function safeStorage<T>(operation: () => T, fallback: T): T {
  try {
    return operation();
  } catch (error) {
    ErrorHandler.handleError(error, 'storage');
    return fallback;
  }
}

export async function safeAsync<T>(
  operation: () => Promise<T>,
  fallback: T,
  source: ErrorSource
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    ErrorHandler.handleError(error, source);
    return fallback;
  }
}