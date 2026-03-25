# wedding-core: Code Standards & Structure

**Last Updated**: 2026-03-26
**Version**: 1.0.0-alpha
**Applies To**: All code within wedding-core project

## Overview

This document defines coding standards, file organization patterns, naming conventions, and best practices for the wedding-core platform. All code must adhere to these standards to ensure consistency, maintainability, and quality.

## Core Development Principles

### YAGNI (You Aren't Gonna Need It)
- Avoid over-engineering and premature optimization
- Implement features only when needed
- Don't build infrastructure for hypothetical future requirements
- Start simple, refactor when necessary

### KISS (Keep It Simple, Stupid)
- Prefer simple, straightforward solutions
- Avoid unnecessary complexity
- Write code that's easy to understand and modify
- Choose clarity over cleverness

### DRY (Don't Repeat Yourself)
- Eliminate code duplication
- Extract common logic into reusable functions/modules
- Use composition and abstraction appropriately
- Maintain single source of truth

---

## File Organization Standards

### Directory Structure

See `codebase-summary.md` for complete structure. Key locations:

```
wedding-core/
├── app/                  # Next.js App Router pages
├── components/           # React components
├── lib/                  # Utilities and configuration
├── types/                # TypeScript type definitions
├── styles/               # Global and component styles
├── hooks/                # Custom React hooks
├── public/               # Static assets
└── docs/                 # Project documentation
```

### Component File Organization

Components follow this structure:

```
components/
├── wedding/
│   └── hero/
│       ├── HeroElegant.tsx      # PascalCase component file
│       ├── HeroRustic.tsx
│       ├── hero.module.css      # Optional component styles
│       └── hero-utils.ts        # Optional component utilities
```

---

## Naming Conventions

### Files and Directories

**React Components** — PascalCase
```
HeroSection.tsx
GalleryImage.tsx
RSVPForm.tsx
CountdownTimer.tsx
```

**Utilities and Hooks** — camelCase
```
formatDate.ts
useCountdown.ts
validateEmail.ts
wedding-config.ts
```

**Styles** — kebab-case
```
elegant-template.css
modern-hero.css
gallery-lightbox.css
```

**Directories** — kebab-case
```
components/
├── wedding/
├── animations/
├── templates/
├── ui/

lib/
├── wedding-config.ts
├── form-validation.ts

routes/
├── our-story/
├── rsvp/
```

### TypeScript Naming

**Interfaces** — PascalCase with `I` prefix (optional) or no prefix
```typescript
interface WeddingConfig { /* ... */ }
interface CoupleInfo { /* ... */ }
interface RSVPFormData { /* ... */ }
```

**Types** — PascalCase
```typescript
type Guest = { /* ... */ };
type AnimationVariant = 'fade' | 'slide' | 'scale';
```

**Constants** — UPPER_SNAKE_CASE (for true constants)
```typescript
const MAX_GUEST_LIST_SIZE = 1000;
const DEFAULT_ANIMATION_DURATION = 600;
const SITE_NAME = 'wedding-core';
```

**Variables & Functions** — camelCase
```typescript
let currentGuestCount = 0;
function calculateCountdownTime() { /* ... */ }
const theme = { /* ... */ };
```

**Boolean Variables** — Prefix with `is`, `has`, `can`, `should`
```typescript
const isLoading = false;
const hasRSVPed = true;
const canSubmitForm = true;
const shouldShowAnimation = true;
```

---

## TypeScript Standards

### Strict Mode
- Enable `strict: true` in `tsconfig.json`
- No `any` types allowed (except for unavoidable third-party code)
- Use `unknown` for unknown types, then narrow with type guards

### Type Annotations

**Explicit Return Types**:
```typescript
// Good
function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US').format(date);
}

// Avoid
function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US').format(date);
}
```

**Component Props**:
```typescript
interface HeroProps {
  couple: Couple;
  wedding: Wedding;
  template?: 'elegant' | 'rustic' | 'modern' | 'minimalist';
  className?: string;
}

export const Hero: React.FC<HeroProps> = ({ couple, wedding }) => {
  // ...
};
```

### Type Definitions
```typescript
// In types/wedding.ts
export interface Couple {
  name: string;
  photo: string;
  story: string;
  socials: SocialLink[];
}

export interface Wedding {
  date: string;      // ISO 8601
  time: string;      // HH:mm format
  location: string;
  timezone: string;
}
```

---

## React & Next.js Standards

### Server vs Client Components

**Server Components** (default in App Router):
```typescript
// app/our-story/page.tsx - Server component
import { CoupleStory } from '@/components/wedding/sections/CoupleStory';

export default function OurStoryPage() {
  return <CoupleStory />;
}
```

**Client Components** (use `'use client'` directive):
```typescript
'use client';

import { useState } from 'react';
import { RSVPForm } from '@/components/wedding/rsvp/RSVPForm';

export default function RSVPPage() {
  const [submitted, setSubmitted] = useState(false);
  return <RSVPForm onSubmit={() => setSubmitted(true)} />;
}
```

### Component Structure

Keep components under **200 lines**. Split larger components:

```typescript
// Good - focused component
export const GalleryImage: React.FC<GalleryImageProps> = ({ image, onClick }) => {
  return (
    <motion.img
      src={image.url}
      alt={image.alt}
      onClick={() => onClick(image)}
      whileHover={{ scale: 1.05 }}
    />
  );
};

// Bad - too complex
export const Gallery: React.FC<GalleryProps> = ({ images }) => {
  // ... 300+ lines of logic
  return <div>...</div>;
};

// Better - split into smaller components
const Gallery: React.FC<GalleryProps> = ({ images }) => {
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  return (
    <>
      <GalleryGrid images={images} onSelect={setSelected} />
      {selected && <Lightbox image={selected} onClose={() => setSelected(null)} />}
    </>
  );
};
```

### Hooks Usage

**Custom Hooks**:
```typescript
// hooks/use-countdown.ts
export function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // countdown logic
  }, [targetDate]);

  return timeLeft;
}
```

**Hook Rules**:
- Only call hooks at top level (not in loops, conditions, nested functions)
- Only call hooks from React components and custom hooks
- Custom hooks should be prefixed with `use`
- Extract hooks from complex components

---

## Styling Standards

### Tailwind CSS

**Mobile-First Responsive Design**:
```typescript
<div className="text-sm md:text-base lg:text-lg">
  {/* Starts at small on mobile, grows on larger screens */}
</div>
```

**Class Organization**:
1. Layout (display, flex, grid, etc.)
2. Spacing (padding, margin)
3. Sizing (width, height)
4. Typography (font, text-align)
5. Colors (text, background, border)
6. Effects (shadow, opacity, transform)
7. Responsive (md:, lg:, etc.)
8. Hover/Focus states

```typescript
// Good organization
<button className="flex items-center justify-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none md:px-6 md:py-3">
  Click me
</button>
```

**CSS Modules for Component-Specific Styles**:
```typescript
// components/wedding/hero/Hero.tsx
import styles from './hero.module.css';

export const Hero: React.FC = () => (
  <section className={styles.container}>
    {/* ... */}
  </section>
);
```

**Custom Properties for Theming**:
```css
/* styles/variables.css */
:root {
  --color-primary: hsl(39, 89%, 54%);
  --color-secondary: hsl(0, 0%, 20%);
  --font-heading: 'Cormorant Garant';
  --font-body: 'Inter';
}

.elegant-template {
  --color-primary: hsl(39, 89%, 54%);
  --color-secondary: hsl(0, 0%, 20%);
}

.rustic-template {
  --color-primary: hsl(34, 59%, 46%);
  --color-secondary: hsl(28, 76%, 85%);
}
```

---

## Animation Standards (Framer Motion)

### Variants Pattern

**Centralized Variants** in `lib/animations.ts`:
```typescript
export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6 },
  },
};

export const slideUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};
```

**Using Variants**:
```typescript
<motion.div
  variants={fadeInVariants}
  initial="hidden"
  animate="visible"
>
  Content
</motion.div>
```

**Scroll Animations**:
```typescript
import { useInView } from 'framer-motion';

export const AnimatedSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.section
      ref={ref}
      variants={slideUpVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      Content
    </motion.section>
  );
};
```

**Timing Consistency**:
- Fast interactions: 150-200ms
- Standard animations: 400-600ms
- Complex animations: 800-1200ms
- Respect `prefers-reduced-motion` preference

---

## Form Standards

### React Hook Form + Zod

**Schema Definition** (`lib/form-validation.ts`):
```typescript
import { z } from 'zod';

export const rsvpSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  attending: z.enum(['yes', 'no', 'maybe']),
  guestCount: z.number().min(1).max(10),
  dietaryRestrictions: z.string().optional(),
});

export type RSVPFormData = z.infer<typeof rsvpSchema>;
```

**Form Component**:
```typescript
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { rsvpSchema, type RSVPFormData } from '@/lib/form-validation';

export const RSVPForm: React.FC = () => {
  const form = useForm<RSVPFormData>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      attending: 'yes',
      guestCount: 1,
    },
  });

  async function onSubmit(data: RSVPFormData) {
    // Handle submission
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {/* Form fields */}
    </form>
  );
};
```

---

## Testing Standards

### Unit Testing (Vitest)

**Test File Location**:
```
components/wedding/hero/
├── HeroElegant.tsx
└── HeroElegant.test.tsx      # Colocated with component
```

**Test Structure**:
```typescript
import { render, screen } from '@testing-library/react';
import { HeroElegant } from './HeroElegant';

describe('HeroElegant', () => {
  it('renders couple name', () => {
    const mockCouple = { name: 'Jane & John' };
    render(<HeroElegant couple={mockCouple} />);
    expect(screen.getByText('Jane & John')).toBeInTheDocument();
  });

  it('renders wedding date', () => {
    const mockWedding = { date: '2024-06-15' };
    render(<HeroElegant wedding={mockWedding} />);
    expect(screen.getByText(/June 15, 2024/)).toBeInTheDocument();
  });
});
```

**Coverage Target**: 80%+ of component code

---

## Code Quality

### Error Handling

```typescript
// Good - explicit error handling
try {
  const response = await fetch('/api/rsvp', { method: 'POST', body });
  if (!response.ok) {
    throw new Error(`RSVP submission failed: ${response.statusText}`);
  }
  return await response.json();
} catch (error) {
  console.error('RSVP Error:', error);
  throw new Error('Failed to submit RSVP. Please try again.');
}

// Avoid - silent failures
const response = await fetch('/api/rsvp', { method: 'POST', body });
const data = await response.json();  // Might fail silently
```

### Comments

Only comment **why**, not **what**:
```typescript
// Good - explains intent
// Limit to 1000 guests to avoid performance issues with large lists
const MAX_GUEST_LIST_SIZE = 1000;

// Avoid - states the obvious
// Set max guest list size
const MAX_GUEST_LIST_SIZE = 1000;
```

### Git Commits

Follow Conventional Commits format:

```
feat: add countdown timer component
fix: resolve animation flickering on mobile
docs: update component prop documentation
style: format code with Prettier
test: add tests for RSVP form validation
refactor: extract hero animation logic
perf: optimize gallery image loading
chore: update dependencies
```

**Format**: `type(scope): description`

**Types**: feat, fix, docs, style, test, refactor, perf, chore

---

## File Size Limits

- **Components**: < 200 lines
- **Utilities**: < 150 lines
- **Hooks**: < 100 lines
- **Types**: < 200 lines
- **Documentation**: < 800 lines (split by topic)

Split files when approaching these limits.

---

## Import/Export Standards

**Explicit Exports**:
```typescript
// Good
export const MyComponent: React.FC = () => {
  // ...
};

// Avoid default exports for components
export default MyComponent;
```

**Import Organization**:
```typescript
// 1. External libraries
import React from 'react';
import { motion } from 'framer-motion';

// 2. Next.js specific
import { useRouter } from 'next/navigation';

// 3. Internal absolute imports
import { weddingConfig } from '@/lib/wedding-config';
import { HeroSection } from '@/components/wedding/hero';

// 4. Types
import type { WeddingConfig } from '@/types/wedding';
import type { HeroProps } from '@/components/wedding/hero';

// 5. Styles (if any)
import styles from './my-component.module.css';
```

---

## Accessibility (a11y)

### Semantic HTML
```typescript
// Good
<button onClick={handleRSVP}>Submit RSVP</button>
<nav aria-label="Main navigation">{/* ... */}</nav>
<form aria-label="RSVP form">{/* ... */}</form>

// Avoid
<div onClick={handleRSVP}>Submit RSVP</div>
<div role="navigation">{/* ... */}</div>
```

### ARIA Labels
```typescript
<img src="couple-photo.jpg" alt="Jane and John on their wedding day" />
<button aria-label="Open photo lightbox">{/* ... */}</button>
<div role="region" aria-live="polite" aria-label="Guest count">
  {guestCount} guests confirmed
</div>
```

### Color Contrast
- Text: Minimum 4.5:1 contrast ratio
- Large text: Minimum 3:1 contrast ratio
- UI components: Minimum 3:1 contrast ratio

---

## Performance Guidelines

### Image Optimization
```typescript
import Image from 'next/image';

export const GalleryImage: React.FC = ({ src, alt }) => (
  <Image
    src={src}
    alt={alt}
    width={800}
    height={600}
    sizes="(max-width: 768px) 100vw, 50vw"
    priority={false}  // Lazy load by default
  />
);
```

### Code Splitting
```typescript
// Lazy load heavy components
const GalleryLightbox = dynamic(() => import('./GalleryLightbox'), {
  loading: () => <LoadingSpinner />,
});
```

---

**Document Version**: 1.0
**Last Updated**: 2026-03-26
