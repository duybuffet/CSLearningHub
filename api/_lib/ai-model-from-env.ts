import { anthropic } from '@ai-sdk/anthropic';
import { google } from '@ai-sdk/google';
import type { LanguageModel } from 'ai';

// Newest stable Flash-named model on ai.google.dev/gemini-api/docs/models (checked 2026-12-18). Override with AI_MODEL.
export const DEFAULT_GOOGLE_MODEL = 'gemini-3.8-flash';
export const DEFAULT_ANTHROPIC_MODEL = 'claude-haiku-5-5';

export type ProviderName = 'google' | 'anthropic';
type Env = Record<string, string | undefined>;

export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConfigError';
  }
}

/** Pure env → { provider, modelId, keyVar }. Throws ConfigError (→ 503) on an unknown provider or a missing key. */
export function resolveProviderConfig(env: Env = process.env): { provider: ProviderName; modelId: string } {
  const provider = (env.AI_PROVIDER || 'google').trim().toLowerCase();
  if (provider !== 'google' && provider !== 'anthropic') throw new ConfigError('unknown AI_PROVIDER');
  const keyVar = provider === 'google' ? 'GOOGLE_GENERATIVE_AI_API_KEY' : 'ANTHROPIC_API_KEY';
  if (!env[keyVar]) throw new ConfigError('missing provider key');
  const modelId = env.AI_MODEL?.trim() || (provider === 'google' ? DEFAULT_GOOGLE_MODEL : DEFAULT_ANTHROPIC_MODEL);
  return { provider, modelId };
}

/** Provider packages read the key from their standard env var. */
export function modelFromEnv(env: Env = process.env): LanguageModel {
  const { provider, modelId } = resolveProviderConfig(env);
  return provider === 'google' ? google(modelId) : anthropic(modelId);
}
