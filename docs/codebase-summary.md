# wedding-core: Codebase Summary

**Last Updated**: 2026-03-26
**Version**: 1.0.0-alpha
**Type**: Next.js Wedding Website Platform
**Phase**: 1 (Foundation) Complete
**Status**: Ready for Phase 2 (Core Components)

## Overview

wedding-core is a Next.js 14-based platform for creating beautiful, customizable wedding websites. The codebase is organized around a template system with reusable components, animations powered by Framer Motion, and a flexible wedding data layer.

**Current State**: Phase 1 completed with Next.js 14.2.35, TypeScript strict mode, Tailwind CSS, shadcn/ui components, and theme system ready. Project is fully compilable with zero build errors.

## Project Structure

```
wedding-core/
├── app/                        # Next.js 14 App Router
│   ├── layout.tsx              # Root layout with font variables (✅ Phase 1)
│   ├── page.tsx                # Home page (✅ Phase 1)
│   ├── globals.css             # Global styles with theme variables (✅ Phase 1)
│   │
│   ├── (site)/                # Public wedding site routes (🔲 Phase 2+)
│   │   ├── page.tsx           # Home/hero page
│   │   ├── rsvp/              # RSVP page and routes
│   │   │   └── page.tsx       # RSVP form
│   │   ├── gallery/           # Photo gallery
│   │   │   └── page.tsx       # Gallery page
│   │   ├── our-story/         # Couple story page
│   │   │   └── page.tsx
│   │   ├── venue/             # Venue & events information
│   │   │   └── page.tsx
│   │   └── layout.tsx         # Site layout with nav
│   │
│   ├── (admin)/               # Admin dashboard (🔲 Future)
│   │   └── dashboard/
│   ├── api/                   # API routes (🔲 Phase 6+)
│   │   └── rsvp/             # RSVP form submission
│   └── not-found.tsx          # 404 error page
│
├── components/
│   ├── ui/                    # Base shadcn/ui components (✅ Phase 1)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── form.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   └── dialog.tsx
│   │
│   ├── wedding/               # Wedding-specific components (🔲 Phase 2+)
│   │   ├── hero/              # Hero section variants
│   │   │   ├── HeroElegant.tsx
│   │   │   ├── HeroRustic.tsx
│   │   │   ├── HeroModern.tsx
│   │   │   └── HeroMinimalist.tsx
│   │   │
│   │   ├── countdown/         # Countdown timer
│   │   │   ├── CountdownTimer.tsx
│   │   │   └── CountdownDisplay.tsx
│   │   │
│   │   ├── rsvp/              # RSVP form
│   │   │   ├── RSVPForm.tsx
│   │   │   └── RSVPSuccess.tsx
│   │   │
│   │   ├── gallery/           # Photo gallery
│   │   │   ├── Gallery.tsx
│   │   │   ├── Lightbox.tsx
│   │   │   └── GalleryImage.tsx
│   │   │
│   │   ├── timeline/          # Event timeline
│   │   │   ├── EventTimeline.tsx
│   │   │   └── TimelineEvent.tsx
│   │   │
│   │   ├── sections/          # Reusable content sections
│   │   │   ├── CoupleStory.tsx
│   │   │   └── VenueInfo.tsx
│   │   │
│   │   └── nav/               # Navigation components
│   │       └── SiteNav.tsx
│   │
│   ├── animations/            # Reusable animation wrappers (🔲 Phase 4)
│   │   ├── FadeIn.tsx
│   │   ├── SlideUp.tsx
│   │   └── ParallaxSection.tsx
│   │
│   └── templates/             # Wedding template compositions (🔲 Phase 3)
│       ├── ElegantTemplate.tsx
│       ├── RusticTemplate.tsx
│       ├── ModernTemplate.tsx
│       └── MinimalistTemplate.tsx
│
├── lib/                       # Utility functions and configuration
│   ├── fonts.ts               # Font variable exports (✅ Phase 1)
│   ├── utils.ts               # Utility functions including cn() (✅ Phase 1)
│   ├── wedding-config.ts      # Wedding data schema & types (🔲 Phase 2)
│   ├── themes.ts              # Template theme definitions (🔲 Phase 3)
│   ├── animations.ts          # Animation variants & presets (🔲 Phase 4)
│   └── form-validation.ts     # Zod schemas for form validation (🔲 Phase 2)
│
├── styles/
│   ├── globals.css            # Global styles with theme variables (✅ Phase 1)
│   └── templates/             # Template-specific overrides (🔲 Phase 3)
│       ├── elegant.css
│       ├── rustic.css
│       ├── modern.css
│       └── minimalist.css
│
├── public/
│   ├── fonts/                 # Fonts (if using self-hosted)
│   ├── images/                # Images (🔲 Phase 2+)
│   │   ├── templates/
│   │   ├── icons/
│   │   └── placeholder/
│   └── manifest.json          # PWA manifest (🔲 Future)
│
├── types/                     # TypeScript types (🔲 Phase 2)
│   ├── wedding.ts             # TypeScript types for wedding data
│   ├── component.ts           # Component prop types
│   └── form.ts                # Form-related types
│
├── hooks/                     # React custom hooks (🔲 Phase 2+)
│   ├── useCountdown.ts        # Countdown timer hook
│   ├── useTheme.ts            # Theme switching hook
│   └── useFormState.ts        # Form state management
│
├── .claude/                   # Claude Code configuration
│   ├── rules/
│   ├── commands/
│   └── agents/
│
├── docs/                      # Project documentation (✅ Phase 1 updated)
│   ├── project-overview-pdr.md
│   ├── codebase-summary.md
│   ├── code-standards.md
│   ├── system-architecture.md
│   ├── project-roadmap.md
│   ├── project-changelog.md
│   └── design-guidelines.md
│
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── next.config.ts             # Next.js configuration (✅ Phase 1)
├── tailwind.config.ts         # Tailwind CSS configuration (✅ Phase 1)
├── tsconfig.json              # TypeScript configuration (✅ Phase 1)
├── eslint.config.mjs          # ESLint configuration (✅ Phase 1)
├── package.json               # Node.js dependencies (✅ Phase 1)
├── package-lock.json          # Dependency lock file
└── README.md                  # Project overview

```

## Core Technologies

### Frontend Framework (✅ Phase 1 Complete)
- **Next.js 14.2.35** — React framework with App Router (SSR, SSG, ISR)
- **React 18+** — UI component library
- **TypeScript 5+** — Strict type checking (enabled)

### Styling & Design (✅ Phase 1 Complete)
- **Tailwind CSS 3.x** — Utility-first CSS framework
- **CSS Custom Properties** — Dynamic theming support for 3 templates
- **Google Fonts** — Playfair Display, Lora, Montserrat, Inter, Cormorant Garamond
- **Responsive Design** — Mobile-first approach with breakpoints

### Component Library & UI (✅ Phase 1 Complete)
- **shadcn/ui** — Pre-built UI components (Button, Card, Form, Input, Label, Dialog)
- **Radix UI** — Headless UI component primitives (underlying shadcn/ui)
- **Lucide React** — Icon library (planned Phase 2+)

### Animations & Interactions (🔲 Planned Phase 4)
- **Framer Motion 10.x** — Production animation library
  - Variants for reusable animation patterns
  - useInView hook for scroll animations
  - useSpring for physics-based animations

### Forms & Validation (🔲 Planned Phase 2)
- **React Hook Form** — Efficient form state management
- **Zod** — TypeScript-first schema validation

### Development Tools (✅ Phase 1 Complete)
- **ESLint** — Code linting (configured)
- **Prettier** — Code formatting (configured)
- **Vitest** — Unit testing framework (planned Phase 7)
- **React Testing Library** — Component testing utilities (planned Phase 7)

### Package Manager & Build (✅ Phase 1 Complete)
- **npm** — Dependency management
- **Next.js Build System** — Optimized production bundling (zero errors)

### Deployment (🔲 Planned Phase 8)
- **Vercel** — Primary hosting (Next.js native, single-click deploy)
- **Netlify** — Alternative hosting option
- **Static Export** — Option for static hosting (nginx, CDN)

---

## Data Architecture

### Wedding Configuration Data

**Source**: `lib/wedding-config.ts` (TypeScript-based)

```typescript
type WeddingConfig = {
  couple: {
    name: string;
    photo: string;
    story: string;
    socials: { platform: string; url: string }[];
  };
  wedding: {
    date: string;           // ISO 8601 format
    time: string;
    location: string;
    timezone: string;
  };
  venue: {
    name: string;
    address: string;
    mapUrl: string;
    phone: string;
  };
  events: Array<{
    name: string;
    time: string;
    location: string;
    description: string;
  }>;
  gallery: Array<{
    url: string;
    caption: string;
    alt: string;
  }>;
  rsvp: {
    enabled: boolean;
    deadline: string;
    allowPlusOne: boolean;
  };
  theme: {
    template: 'elegant' | 'rustic' | 'modern' | 'minimalist';
    colors: { [key: string]: string };
    fonts: { heading: string; body: string };
  };
};
```

**Data Sources**:
1. **Static Config** — Checked-in TypeScript file (no deployment, pre-build)
2. **JSON File** — Loaded at build time or runtime
3. **Headless CMS** — Contentful, Sanity, or Strapi (future phase)
4. **Database** — Supabase or Firebase (SaaS tier)

### Reactive Data Flow

```
WeddingConfig (TypeScript)
    ↓
Context Provider (React Context)
    ↓
Template Component
    ├→ Hero Section
    ├→ Section Components
    └→ Footer
         ↓
    Child Components (consume via useContext)
```

---

## Component Patterns

### 1. Template Pattern
Templates are container components that compose all page sections:

```tsx
// ElegantTemplate.tsx
export const ElegantTemplate: React.FC<{config: WeddingConfig}> = ({ config }) => (
  <div className="elegant-template">
    <ElegantHero couple={config.couple} wedding={config.wedding} />
    <StorySection couple={config.couple} />
    <GallerySection gallery={config.gallery} />
    {/* ... more sections */}
  </div>
);
```

### 2. Animation Wrapper Pattern
Reusable animation components wrap content:

```tsx
// FadeIn.tsx - Reusable fade-in animation
export const FadeIn: React.FC<{children: React.ReactNode}> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
  >
    {children}
  </motion.div>
);
```

### 3. Section Component Pattern
Each page section is a self-contained component:

```tsx
// sections/CoupleStory.tsx
export const CoupleStory: React.FC<{couple: Couple}> = ({ couple }) => (
  <section className="py-20">
    <Container>
      <Heading>{couple.name}</Heading>
      <Body>{couple.story}</Body>
    </Container>
  </section>
);
```

### 4. Form Component Pattern
Forms use React Hook Form with Zod validation:

```tsx
// rsvp/RSVPForm.tsx
export const RSVPForm = () => {
  const form = useForm<RSVPInput>({
    resolver: zodResolver(rsvpSchema),
  });
  return <Form {...form}>{/* fields */}</Form>;
};
```

---

## Animation Architecture

### Framer Motion Variants

Centralized animation variants in `lib/animations.ts`:

```typescript
export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

export const slideUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const staggerContainerVariants = {
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};
```

### Scroll-Triggered Animations

Using Framer Motion's `useInView` hook:

```tsx
const ref = useRef(null);
const isInView = useInView(ref, { once: true });

<motion.div
  ref={ref}
  variants={fadeInVariants}
  initial="hidden"
  animate={isInView ? "visible" : "hidden"}
/>
```

### Page Transitions

Using Framer Motion's `AnimatePresence`:

```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={pathname}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    {children}
  </motion.div>
</AnimatePresence>
```

---

## Type Safety

### TypeScript Strict Mode
- `strict: true` in `tsconfig.json`
- No `any` types allowed
- Explicit return types for functions
- Type narrowing for conditional logic

### Type Definitions

**Location**: `types/wedding.ts` and `types/component.ts`

```typescript
// Core types
export interface Couple { /* ... */ }
export interface Wedding { /* ... */ }
export interface Guest { /* ... */ }
export interface RSVPData { /* ... */ }

// Component props
export interface HeroProps { config: WeddingConfig }
export interface GalleryProps { images: GalleryImage[] }
```

---

## Styling Architecture

### Tailwind CSS Organization

**Global Styles** (`styles/globals.css`):
- Base styles (fonts, reset)
- Custom CSS properties for theming
- Utility class extensions

**Per-Template Styles** (`styles/templates/elegant.css`, etc.):
- Template-specific CSS overrides
- Custom utility classes
- Template-specific animations

### Theme System

**CSS Custom Properties**:
```css
/* Primary colors */
--color-primary: hsl(39, 89%, 54%);
--color-secondary: hsl(0, 0%, 20%);

/* Typography */
--font-heading: 'Cormorant Garant';
--font-body: 'Inter';

/* Spacing */
--space-unit: 4px;
--space-md: calc(var(--space-unit) * 4);
```

**Config-Based Theme**:
```typescript
// lib/themes.ts
export const themes = {
  elegant: {
    colors: { primary: '#FFD700', secondary: '#2C2C2C' },
    fonts: { heading: 'Cormorant Garant', body: 'Inter' },
  },
  rustic: { /* ... */ },
  // ...
};
```

---

## Performance Considerations

### Image Optimization
- **Next.js Image Component** for automatic optimization
- **Responsive Images** with srcSet
- **Lazy Loading** by default
- **WebP/AVIF** format support

### Code Splitting
- **Route-Based Splitting** via Next.js App Router
- **Component Lazy Loading** with React.lazy (if needed)
- **Dynamic Imports** for large dependencies

### Bundle Size Targets
- **Main Bundle**: < 150KB (gzipped)
- **Per-Template Bundle**: < 50KB additional (gzipped)
- **Animation Library**: Framer Motion ~40KB

### Core Web Vitals
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

---

## Development Workflow

### Local Development (✅ Phase 1 Complete)
```bash
npm install              # Install dependencies
npm run dev              # Start dev server at http://localhost:3000
npm run build            # Build for production (zero errors)
npm run start            # Start production server
npm run lint             # Lint code with ESLint
npm run format           # Format with Prettier
npm run test             # Run tests with Vitest (planned Phase 7)
```

### File Structure Conventions (✅ Phase 1 Implemented)
- **Components**: PascalCase (e.g., `HeroSection.tsx`)
- **Utilities**: camelCase (e.g., `formatDate.ts`)
- **Styles**: kebab-case (e.g., `elegant-template.css`)
- **Routes**: kebab-case directories (e.g., `our-story/`)
- **Directories**: kebab-case (e.g., `components/ui/`, `lib/`)

### Build Status
- ✅ Dev server runs without errors
- ✅ TypeScript strict mode enabled and compiling
- ✅ Tailwind CSS configured and working
- ✅ All base components in place
- ✅ Font system ready
- ✅ Theme system configured for 3 templates

---

**Document Version**: 1.1
**Last Updated**: 2026-03-26
**Status**: Phase 1 Complete - Ready for Phase 2 (Core Components)
**Next Steps**: Implement wedding-specific components (Hero, Countdown, RSVP, Gallery)
