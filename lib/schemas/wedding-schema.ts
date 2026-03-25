import { z } from 'zod';

export const coupleSchema = z.object({
  partner1: z.object({
    name: z.string().min(1),
    role: z.string().default('Partner'),
  }),
  partner2: z.object({
    name: z.string().min(1),
    role: z.string().default('Partner'),
  }),
  story: z.string().optional(),
  photos: z.object({
    hero: z.string(),
    couple: z.string().optional(),
    story: z.array(z.string()).default([]),
  }),
});

export const eventSchema = z.object({
  date: z.string(),
  timezone: z.string().default('America/New_York'),
  venue: z.object({
    name: z.string(),
    address: z.string(),
    mapUrl: z.string().url().optional(),
    description: z.string().optional(),
  }),
  schedule: z.array(
    z.object({
      name: z.string(),
      time: z.string(),
      location: z.string().optional(),
      description: z.string().optional(),
      icon: z.string().optional(),
    })
  ),
});

export const gallerySchema = z.object({
  title: z.string().default('Our Gallery'),
  images: z.array(
    z.object({
      src: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
      width: z.number().optional(),
      height: z.number().optional(),
    })
  ),
});

export const rsvpSchema = z.object({
  enabled: z.boolean().default(true),
  deadline: z.string().optional(),
  mealOptions: z.array(z.string()).default(['Beef', 'Fish', 'Vegetarian']),
  collectSongRequest: z.boolean().default(false),
  maxGuests: z.number().default(5),
});

export const themeSchema = z.object({
  template: z.enum(['romantic', 'modern', 'elegant']).default('romantic'),
  colors: z.record(z.string()).optional(),
  fonts: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
    })
    .optional(),
});

export const weddingConfigSchema = z.object({
  couple: coupleSchema,
  event: eventSchema,
  gallery: gallerySchema,
  rsvp: rsvpSchema,
  theme: themeSchema.default({ template: 'romantic' }),
  meta: z
    .object({
      title: z.string().optional(),
      description: z.string().optional(),
      ogImage: z.string().optional(),
    })
    .optional(),
});

export type WeddingConfig = z.infer<typeof weddingConfigSchema>;
export type CoupleConfig = z.infer<typeof coupleSchema>;
export type EventConfig = z.infer<typeof eventSchema>;
export type GalleryConfig = z.infer<typeof gallerySchema>;
export type RSVPConfig = z.infer<typeof rsvpSchema>;
export type ThemeConfig = z.infer<typeof themeSchema>;
