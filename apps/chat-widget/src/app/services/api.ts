const getBaseUrl = (): string => {
  const base = (import.meta as unknown as { env?: { VITE_API_BASE_URL?: string } }).env?.VITE_API_BASE_URL;
  return base ?? '/api';
};

export async function api<T>(
  path: string,
  options?: Omit<RequestInit, 'body'> & { body?: unknown }
): Promise<T> {
  const url = `${getBaseUrl()}${path.startsWith('/') ? path : `/${path}`}`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(typeof options?.headers === 'object' && !(options.headers instanceof Headers)
      ? (options.headers as Record<string, string>)
      : {}),
  };
  const body =
    options?.body != null && typeof options.body === 'object' && !(options.body instanceof FormData)
      ? JSON.stringify(options.body)
      : undefined;
  const init: RequestInit = {
    ...options,
    headers,
    body,
  };
  const res = await fetch(url, init);
  if (!res.ok) {
    const errBody = await res.text();
    let message = errBody;
    try {
      const j = JSON.parse(errBody);
      message = j.message ?? j.error ?? errBody;
    } catch {
      // use errBody as message
    }
    throw new Error(message || `HTTP ${res.status}`);
  }
  const text = await res.text();
  if (!text) return undefined as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    return text as unknown as T;
  }
}

export interface HealthResponse {
  status: string;
  vectorStoreInitialized: boolean;
}

export async function healthCheck(): Promise<HealthResponse> {
  return api<HealthResponse>('/health', { method: 'GET' });
}
