import type { WeddingConfig } from '@/lib/schemas/wedding-schema';

export type ClientConfig = Record<string, () => Promise<{ default: Partial<WeddingConfig> }>>;
