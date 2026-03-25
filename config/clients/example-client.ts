import type { WeddingConfig } from '@/lib/schemas/wedding-schema';

const config: Partial<WeddingConfig> = {
  couple: {
    partner1: {
      name: 'Sarah',
      role: 'Bride',
    },
    partner2: {
      name: 'John',
      role: 'Groom',
    },
    story:
      'Sarah and John met during a hiking trip in the mountains and have been inseparable ever since. Their love for adventure brought them together, and now they embark on the greatest adventure of all.',
    photos: {
      hero: '/images/clients/example/hero.jpg',
      couple: '/images/clients/example/couple.jpg',
      story: [],
    },
  },
  theme: {
    template: 'elegant',
  },
  meta: {
    title: 'Sarah & John — October 15, 2026',
    description: 'Celebrating the union of Sarah and John.',
  },
};

export default config;
