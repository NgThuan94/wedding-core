import { weddingConfigSchema, type WeddingConfig } from '@/lib/schemas/wedding-schema';
import { defaultConfig } from '@/lib/wedding-config';

function deepMerge<T extends Record<string, unknown>>(base: T, override: Partial<T>): T {
  const result = { ...base };
  for (const key in override) {
    const val = override[key];
    if (val !== undefined && val !== null) {
      if (
        typeof val === 'object' &&
        !Array.isArray(val) &&
        typeof result[key] === 'object' &&
        result[key] !== null &&
        !Array.isArray(result[key])
      ) {
        result[key] = deepMerge(
          result[key] as Record<string, unknown>,
          val as Record<string, unknown>
        ) as T[typeof key];
      } else {
        result[key] = val as T[typeof key];
      }
    }
  }
  return result;
}

export function getWeddingConfig(): WeddingConfig {
  const clientId = process.env.NEXT_PUBLIC_CLIENT_ID;

  let clientOverride: Partial<WeddingConfig> = {};
  if (clientId) {
    try {
      const mod = require(`@/config/clients/${clientId}`); // eslint-disable-line
      clientOverride = mod.default ?? mod.config ?? {};
    } catch {
      console.warn(`[wedding-core] Client config "${clientId}" not found, using default`);
    }
  }

  const merged = deepMerge(defaultConfig as Record<string, unknown>, clientOverride as Record<string, unknown>);
  const parsed = weddingConfigSchema.safeParse(merged);

  if (!parsed.success) {
    console.error('[wedding-core] Invalid config:', parsed.error.flatten());
    return weddingConfigSchema.parse(defaultConfig);
  }

  return parsed.data;
}
