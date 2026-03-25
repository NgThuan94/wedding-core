import type { WeddingConfig } from '@/lib/schemas/wedding-schema';

export const defaultConfig: WeddingConfig = {
  couple: {
    partner1: {
      name: 'Alex',
      role: 'Bride',
    },
    partner2: {
      name: 'Jordan',
      role: 'Groom',
    },
    story:
      'We met on a rainy afternoon at a little coffee shop downtown. What started as a chance encounter over a shared umbrella turned into the greatest love story we never expected. Five years later, we are ready to say "I do" surrounded by the people who mean the most to us.',
    photos: {
      hero: '/images/placeholder/hero.jpg',
      couple: '/images/placeholder/couple.jpg',
      story: [
        '/images/placeholder/story-1.jpg',
        '/images/placeholder/story-2.jpg',
        '/images/placeholder/story-3.jpg',
      ],
    },
  },
  event: {
    date: '2026-09-26T16:00:00',
    timezone: 'America/New_York',
    venue: {
      name: 'The Garden Estate',
      address: '123 Blossom Lane, Greenfield, NY 10001',
      mapUrl: 'https://maps.google.com/?q=The+Garden+Estate',
      description:
        'A beautiful historic estate surrounded by manicured gardens and rolling hills, perfect for an intimate celebration.',
    },
    schedule: [
      {
        name: 'Guest Arrival',
        time: '3:30 PM',
        location: 'Main Entrance',
        icon: 'MapPin',
      },
      {
        name: 'Ceremony',
        time: '4:00 PM',
        location: 'The Garden Pavilion',
        description: 'Join us as we exchange our vows under the open sky.',
        icon: 'Heart',
      },
      {
        name: 'Cocktail Hour',
        time: '5:00 PM',
        location: 'The Terrace',
        icon: 'Wine',
      },
      {
        name: 'Reception & Dinner',
        time: '6:30 PM',
        location: 'The Grand Ballroom',
        description: 'Dinner, dancing, and celebrations into the night.',
        icon: 'Music',
      },
    ],
  },
  gallery: {
    title: 'Our Gallery',
    images: [
      { src: '/images/placeholder/gallery-1.jpg', alt: 'Alex and Jordan at the park' },
      { src: '/images/placeholder/gallery-2.jpg', alt: 'Our first vacation together' },
      { src: '/images/placeholder/gallery-3.jpg', alt: 'The proposal moment' },
      { src: '/images/placeholder/gallery-4.jpg', alt: 'Engagement photoshoot' },
      { src: '/images/placeholder/gallery-5.jpg', alt: 'Family gathering' },
      { src: '/images/placeholder/gallery-6.jpg', alt: 'Our favorite place' },
    ],
  },
  rsvp: {
    enabled: true,
    deadline: '2026-08-26',
    mealOptions: ['Beef', 'Fish', 'Vegetarian'],
    collectSongRequest: true,
    maxGuests: 5,
  },
  theme: {
    template: 'romantic',
  },
  meta: {
    title: 'Alex & Jordan — September 26, 2026',
    description: 'Join us to celebrate our wedding day.',
    ogImage: '/images/placeholder/og-image.jpg',
  },
};
