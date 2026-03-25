# wedding-core: System Architecture

**Last Updated**: 2026-03-26
**Version**: 1.0.0-alpha
**Type**: Next.js Frontend Platform

## System Overview

wedding-core is a **client-side first** Next.js platform for building beautiful wedding websites. The architecture emphasizes:
- **Template system** for multiple wedding aesthetics
- **Component-driven development** with reusable UI components
- **Animation-first approach** using Framer Motion
- **Type-safe configuration** with TypeScript
- **Static generation + ISR** for optimal performance
- **Optional backend** for RSVP/guest management

## High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                   Wedding Website (SSG/ISR)             │
│  ┌─────────────────────────────────────────────────────┐│
│  │              Next.js 14 (App Router)                 ││
│  │  ┌──────────────────────────────────────────────────┐││
│  │  │           Public Routes (/site)                  │││
│  │  │  ┌──────────┬────────┬─────────┬──────────────┐ │││
│  │  │  │ Home     │ RSVP   │ Gallery │ Our Story    │ │││
│  │  │  └──────────┴────────┴─────────┴──────────────┘ │││
│  │  └──────────────────────────────────────────────────┘││
│  │  ┌──────────────────────────────────────────────────┐││
│  │  │        Template Layer                             │││
│  │  │  ┌─────────┬────────┬────────┬──────────────┐    │││
│  │  │  │ Elegant │ Rustic │ Modern │ Minimalist   │    │││
│  │  │  └─────────┴────────┴────────┴──────────────┘    │││
│  │  └──────────────────────────────────────────────────┘││
│  │  ┌──────────────────────────────────────────────────┐││
│  │  │        Component Layer                            │││
│  │  │  ┌─────────┬──────────┬────────┬──────────────┐  │││
│  │  │  │ Wedding │ Animation│ Shadows│ Form         │  │││
│  │  │  │ Specific│ Wrappers │UI Lib  │ Validation   │  │││
│  │  │  └─────────┴──────────┴────────┴──────────────┘  │││
│  │  └──────────────────────────────────────────────────┘││
│  │  ┌──────────────────────────────────────────────────┐││
│  │  │        Data & Configuration                       │││
│  │  │  ┌─────────────────────────────────────────────┐ │││
│  │  │  │ WeddingConfig (TypeScript)                  │ │││
│  │  │  │ ├─ Couple Info    │ Theme Config           │ │││
│  │  │  │ ├─ Wedding Date   │ Template Choice        │ │││
│  │  │  │ ├─ Events         │ Color/Font Override    │ │││
│  │  │  │ └─ Gallery        │ Custom Content         │ │││
│  │  │  └─────────────────────────────────────────────┘ │││
│  │  └──────────────────────────────────────────────────┘││
│  └──────────────────────────────────────────────────────┘│
│                                                          │
│  ┌──────────────────────────────────────────────────────┐│
│  │           Optional Backend Services                   ││
│  │  ┌──────────────────────────────────────────────────┐││
│  │  │ API Routes (/api)                                ││
│  │  │ ├─ /api/rsvp - RSVP submission                  │││
│  │  │ ├─ /api/guestbook - Guest book entries          │││
│  │  │ └─ /api/admin - Admin data retrieval             │││
│  │  └──────────────────────────────────────────────────┘││
│  │  ┌──────────────────────────────────────────────────┐││
│  │  │ Data Persistence (Optional)                       ││
│  │  │ ├─ Database (Supabase/Firebase)                 │││
│  │  │ ├─ CMS (Contentful/Sanity)                      │││
│  │  │ └─ Email Service (Sendgrid/Mailgun)             │││
│  │  └──────────────────────────────────────────────────┘││
│  └──────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────┘
```

---

## Layer Architecture

### 1. Presentation Layer (UI Components)

**Purpose**: Render visual elements

**Components**:
- **Page Components** — Route-specific layouts (e.g., `app/(site)/rsvp/page.tsx`)
- **Template Components** — Theme wrappers (e.g., `ElegantTemplate`, `RusticTemplate`)
- **Section Components** — Reusable page sections (Hero, Gallery, Timeline, etc.)
- **Widget Components** — Basic UI building blocks (buttons, forms, cards)
- **Animation Wrappers** — Animation containers (FadeIn, SlideUp, etc.)

**Data Flow**:
```
Route Page
    ↓
Template Component
    ├→ Hero Section
    ├→ Story Section
    ├→ Gallery Section
    └→ Footer Section
         ↓
    Child Components (decorated with animations)
```

### 2. Business Logic Layer (Utilities & Hooks)

**Purpose**: Manage state, validation, and business rules

**Components**:
- **Custom Hooks** — State management (useCountdown, useTheme, useFormState)
- **Form Validation** — Zod schemas for RSVP, guest book
- **Utility Functions** — Helpers (formatDate, calculateDaysUntil)
- **Animation Helpers** — Framer Motion variants and presets

**Example**:
```typescript
// hooks/use-countdown.ts
export function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({ /* ... */ });

  useEffect(() => {
    // Calculate remaining time
    setTimeLeft(calculateCountdown(targetDate));
  }, [targetDate]);

  return timeLeft;
}

// Component usage
const countdown = useCountdown(weddingDate);
<CountdownDisplay {...countdown} />
```

### 3. Data Configuration Layer

**Purpose**: Centralize wedding data and theme configuration

**Structure**:
```typescript
// lib/wedding-config.ts
export const weddingConfig: WeddingConfig = {
  couple: { name: "Jane & John", /* ... */ },
  wedding: { date: "2024-06-15", /* ... */ },
  venue: { /* ... */ },
  events: [ /* ... */ ],
  gallery: [ /* ... */ ],
  theme: { template: 'elegant', /* ... */ },
};
```

**Data Sources** (by priority):
1. **TypeScript Config** — Static, type-checked (preferred)
2. **JSON File** — Loaded at build time
3. **Headless CMS** — Fetched at build/request time (future)
4. **Database** — Dynamic updates (SaaS tier)

### 4. Styling Layer

**Purpose**: Apply visual styles consistently

**Technologies**:
- **Tailwind CSS** — Utility-first styling
- **CSS Custom Properties** — Theme variables
- **CSS Modules** — Component-scoped styles (optional)
- **Framer Motion** — Animation styles

**Theme System**:
```css
/* Elegant template theme */
.elegant-template {
  --color-primary: #FFD700;        /* Gold accent */
  --color-secondary: #2C2C2C;      /* Dark text */
  --font-heading: 'Cormorant Garant';
  --font-body: 'Inter';
}

/* Rustic template theme */
.rustic-template {
  --color-primary: #8B5A3C;        /* Saddle brown */
  --color-secondary: #F5DEB3;      /* Wheat */
}
```

---

## Template System Architecture

### How Templates Work

Templates are **composition containers** that orchestrate all components for a specific aesthetic:

```typescript
// Components/templates/ElegantTemplate/ElegantTemplate.tsx
export const ElegantTemplate: React.FC<ElegantTemplateProps> = ({
  config,
  children
}) => (
  <div className="elegant-template">
    <SiteNav config={config} />
    <ElegantHero couple={config.couple} wedding={config.wedding} />
    <FadeIn><StorySection couple={config.couple} /></FadeIn>
    <GallerySection gallery={config.gallery} />
    <TimelineSection events={config.events} />
    <RSVPSection />
    <SiteFooter config={config} />
  </div>
);
```

### Template Switching

Template selection happens at the **root layout**:

```typescript
// app/layout.tsx
import { weddingConfig } from '@/lib/wedding-config';

// Dynamic import based on config
const TemplateComponent = dynamic(() => {
  if (weddingConfig.theme.template === 'elegant') {
    return import('@/components/templates/ElegantTemplate');
  }
  // ... other templates
});

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <TemplateComponent config={weddingConfig}>
          {children}
        </TemplateComponent>
      </body>
    </html>
  );
}
```

### Key Features

- **Consistent UX** — All templates support same data structure
- **Easy Switching** — Change template via one config line
- **Extendable** — Add new templates without touching existing code
- **Theme Variables** — Per-template CSS custom properties
- **Component Reuse** — Shared components across all templates

---

## Data Flow Architecture

### Configuration-Driven Rendering

```
TypeScript Config (lib/wedding-config.ts)
    ↓
Context Provider (optional wrapper)
    ↓
Root Layout (applies template)
    ↓
Page Components (consume config)
    ↓
Section Components (pass data down)
    ↓
Widget Components (render UI)
```

### Reactive State Flow (RSVP Example)

```
User submits form
    ↓
React Hook Form validates (Zod schema)
    ↓
API call to /api/rsvp
    ↓
Database writes guest data
    ↓
Component state updates (optimistic)
    ↓
UI shows success message
```

### Animation Flow

```
Component mounts / User scrolls
    ↓
Framer Motion useInView hook triggers
    ↓
Variant animations begin (via animate prop)
    ↓
CSS transforms applied (GPU accelerated)
    ↓
Animation completes (CSS cleanup)
```

---

## Component Hierarchy

### Example: Wedding Site Structure

```
Root Layout
├── Navigation Header
│   └── Nav Links
│
├── Hero Section
│   ├── Background Image
│   ├── Text Overlay
│   │   ├── Couple Names
│   │   ├── Wedding Date
│   │   └── CTA Button
│   └── Scroll Animation Wrapper
│
├── Story Section
│   ├── Text Content
│   ├── Couple Photo
│   └── Fade-In Animation
│
├── Gallery Section
│   ├── Image Grid
│   │   └── Gallery Images (with hover)
│   └── Lightbox (conditionally rendered)
│
├── Event Timeline
│   ├── Timeline Line
│   └── Timeline Events (staggered animation)
│
├── RSVP Section
│   └── Form Component
│       ├── Text Input
│       ├── Email Input
│       ├── Attendance Select
│       ├── Guest Count Input
│       └── Submit Button
│
└── Footer
    ├── Contact Info
    └── Social Links
```

---

## State Management

### Simple State (useState)

For component-level state:
```typescript
'use client';

export const GalleryLightbox: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <>
      <Gallery onSelectImage={setSelectedImage} />
      {selectedImage && <Lightbox image={selectedImage} />}
    </>
  );
};
```

### Shared State (Context API)

For theme and config sharing:
```typescript
// contexts/wedding-context.tsx
export const WeddingContext = createContext<WeddingConfig | null>(null);

export const WeddingProvider: React.FC = ({ children }) => (
  <WeddingContext.Provider value={weddingConfig}>
    {children}
  </WeddingContext.Provider>
);

// Usage in components
export const useWedding = () => {
  const context = useContext(WeddingContext);
  if (!context) throw new Error('useWedding must be used within WeddingProvider');
  return context;
};
```

### No Redux/Zustand Initially

Keep state management simple initially. Only add Redux/Zustand if needed:
- Complex nested state
- Frequent state updates across many components
- Need for time-travel debugging

---

## Performance Architecture

### Static Generation (SSG)

**Default behavior** for most pages:

```typescript
// app/(site)/page.tsx
export const metadata = {
  title: 'Jane & John\'s Wedding',
  description: 'Join us for our wedding on June 15, 2024'
};

// Page generated at build time
export default function Home() {
  return <HomePage />;
}
```

**Build Output**: HTML file ready to serve immediately

### Incremental Static Regeneration (ISR)

**For frequently changing content** (gallery, guest count):

```typescript
export const revalidate = 3600; // Revalidate every hour

export default function GalleryPage() {
  // Content regenerated if older than 1 hour
  return <Gallery />;
}
```

### Image Optimization

```typescript
import Image from 'next/image';

<Image
  src={image.url}
  alt={image.alt}
  width={800}
  height={600}
  sizes="(max-width: 768px) 100vw, 50vw"
  priority={false}  // Lazy load
  quality={85}      // Compress slightly
/>
```

### Bundle Size Optimization

- **Code Splitting** — Per-route automatic
- **Dynamic Imports** — Heavy components loaded on demand
- **Tree Shaking** — Unused code removed
- **Minification** — Production build removes whitespace

---

## Optional Backend Architecture (Future)

### API Routes Structure

```
app/api/
├── rsvp/
│   ├── route.ts          # POST /api/rsvp
│   └── [id]/
│       └── route.ts      # GET /api/rsvp/{id}
├── guestbook/
│   └── route.ts          # POST /api/guestbook
└── admin/
    ├── guests/
    │   └── route.ts      # GET /api/admin/guests
    └── stats/
        └── route.ts      # GET /api/admin/stats
```

### Data Persistence Options

| Option | Use Case | Complexity |
|--------|----------|-----------|
| JSON File | Small guest lists (< 100) | Low |
| Supabase (PostgreSQL) | Medium guest lists | Medium |
| Firebase | Serverless, real-time | Low |
| Contentful/Sanity | Content management | Medium |

### Authentication (if admin needed)

```typescript
// lib/auth.ts - Simple token-based auth
import { verify } from 'jsonwebtoken';

export function verifyAdminToken(token: string) {
  try {
    return verify(token, process.env.ADMIN_SECRET);
  } catch {
    throw new Error('Invalid token');
  }
}
```

---

## Deployment Architecture

### Vercel (Recommended)

**Deployment Flow**:
```
Push to GitHub
    ↓
GitHub webhook triggers Vercel
    ↓
Vercel runs build
    ↓
Next.js generates static pages + server functions
    ↓
Deploy to edge network (CDN)
    ↓
Instant invalidation on updates
```

**Benefits**:
- Automatic SSL
- Global CDN
- Serverless functions included
- ISR out of box
- One-click rollbacks

### Static Export (CDN/S3)

**For highly scalable scenarios**:

```bash
npm run build       # Generate .next folder
npm run export      # Export static HTML (requires no API routes)
# Upload 'out' folder to S3/CloudFront
```

**Trade-offs**:
- ✅ Maximum performance
- ❌ No server functions (RSVP needs alternative)
- ❌ No ISR (rebuild required for updates)

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_WEDDING_DATE=2024-06-15
NEXT_PUBLIC_SITE_URL=https://example.com
DATABASE_URL=postgresql://...
SENDGRID_API_KEY=...
ADMIN_SECRET=...
```

**Security**: Keep secrets in environment, not in code

---

## Security Considerations

### Input Validation

All form inputs validated with Zod:
```typescript
const rsvpSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  attending: z.enum(['yes', 'no']),
});
```

### CSRF Protection

Built-in to Next.js forms (SameSite cookies by default)

### Content Security Policy

```typescript
// next.config.ts
headers: async () => [
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'; script-src 'self' 'unsafe-inline';"
  }
]
```

### No Sensitive Data in Client Code

- API keys in .env.local only
- Admin secrets in server-only files
- Guest data stored server-side only

---

## Scalability Considerations

### High Traffic Scenarios

- **CDN Caching** — Static pages cached globally
- **Image Optimization** — Automatic responsive images
- **Database Indexing** — Optimize guest lookups
- **Rate Limiting** — Prevent RSVP spam

### Large Guest Lists (1000+)

- **Pagination** — Don't render all guests at once
- **Lazy Loading** — Load guest info on scroll
- **Search/Filter** — Database-backed queries
- **Aggregation** — Pre-calculate statistics

---

**Document Version**: 1.0
**Last Updated**: 2026-03-26
