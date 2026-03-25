import type { Metadata } from 'next';
import { fontVariables } from '@/lib/fonts';
import { getWeddingConfig } from '@/lib/get-config';
import { WeddingProvider } from '@/contexts/wedding-context';
import '@/styles/globals.css';

export function generateMetadata(): Metadata {
  const config = getWeddingConfig();
  return {
    title: config.meta?.title ?? 'Wedding Invitation',
    description: config.meta?.description ?? 'Your special day, beautifully crafted',
    openGraph: config.meta?.ogImage
      ? { images: [{ url: config.meta.ogImage }] }
      : undefined,
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const config = getWeddingConfig();

  return (
    <html lang="en" data-template={config.theme.template} className={fontVariables}>
      <body className="bg-wedding-bg text-wedding-text font-body">
        <WeddingProvider config={config}>{children}</WeddingProvider>
      </body>
    </html>
  );
}
