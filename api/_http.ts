export interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  query?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface ApiResponse {
  status(code: number): ApiResponse;
  json(body: unknown): ApiResponse;
  setHeader(name: string, value: string): void;
}

export function getBodyRecord(body: unknown): Record<string, unknown> | null {
  let parsed = body;
  if (typeof parsed === 'string') {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      return null;
    }
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return null;
  }
  return parsed as Record<string, unknown>;
}

export interface ErrorDetails {
  message: string;
  code: unknown;
  details: unknown;
  hint: unknown;
}

export function errorDetails(error: unknown): ErrorDetails {
  const record =
    error && typeof error === 'object'
      ? (error as Record<string, unknown>)
      : null;
  const message =
    (typeof record?.message === 'string' && record.message) ||
    (error instanceof Error && error.message) ||
    (typeof error === 'string' && error) ||
    String(error);

  return {
    message,
    code: record?.code,
    details: record?.details,
    hint: record?.hint,
  };
}

export function errorMessage(error: unknown): string {
  return errorDetails(error).message;
}
