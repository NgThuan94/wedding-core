'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { WeddingConfig } from '@/lib/schemas/wedding-schema';

const WeddingContext = createContext<WeddingConfig | null>(null);

export function WeddingProvider({
  config,
  children,
}: {
  config: WeddingConfig;
  children: ReactNode;
}) {
  return <WeddingContext.Provider value={config}>{children}</WeddingContext.Provider>;
}

export function useWedding(): WeddingConfig {
  const ctx = useContext(WeddingContext);
  if (!ctx) {
    throw new Error('useWedding must be used within WeddingProvider');
  }
  return ctx;
}
