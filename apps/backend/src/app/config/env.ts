function required(key: string): string {
  const v = process.env[key];
  if (v == null || v === '') {
    throw new Error(`Missing required env: ${key}`);
  }
  return v;
}

function optional(key: string, fallback: string): string {
  return process.env[key] ?? fallback;
}

export const env = {
  PORT: parseInt(optional('PORT', '3001'), 10),
  CORS_ORIGIN: process.env.CORS_ORIGIN ?? undefined,
  OPENAI_API_KEY: process.env.OPENAI_API_KEY ?? '',
} as const;

export function requireOpenAIKey(): string {
  return required('OPENAI_API_KEY');
}
