# wedding-core

A modern Next.js platform for creating beautiful, customizable wedding websites. wedding-core provides a complete template system, reusable component library, and elegant animation framework to help couples and developers build stunning wedding websites quickly and beautifully.

## Overview

**wedding-core** is a Next.js 14-based SaaS/open-source wedding website builder that combines:
- **Template System**: Multiple pre-designed wedding themes (Elegant, Rustic, Modern, Minimalist)
- **Component Library**: Wedding-specific UI components (RSVP forms, photo galleries, countdown timers, event timelines, guest books)
- **Animation Framework**: Smooth, elegant animations powered by Framer Motion
- **Responsive Design**: Mobile-first, fully responsive wedding websites
- **Customizable Data Layer**: CMS-like wedding configuration system

## Key Features

### Template System
Four distinct wedding website templates, each with a unique aesthetic:
- **Elegant**: Sophisticated serif typography, gold accents, refined animations
- **Rustic**: Warm earth tones, organic textures, natural styling
- **Modern**: Clean sans-serif, bold colors, contemporary layout
- **Minimalist**: Spacious, refined design, focus on content

### Wedding Component Library
Reusable, composable components for common wedding website needs:
- Hero sections and landing pages
- Countdown timers to the big day
- RSVP forms with guest management
- Photo galleries with lightbox
- Event timelines (ceremony, reception, etc.)
- Guest book functionality
- Couple stories and bios
- Venue and location information

### Animation System
Elegant, performant animations built on Framer Motion:
- Page transitions and route animations
- Scroll-triggered animations (fade-in, slide-up, stagger effects)
- Hover animations for interactive elements
- Parallax effects for hero sections
- Motion-safe animations respecting user preferences

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Font**: Cormorant Garant (serif), Inter (sans-serif)
- **Package Manager**: npm/yarn/pnpm

## Project Structure

```
wedding-core/
├── app/                    # Next.js 14 App Router
│   ├── (site)/            # Public wedding site routes
│   │   ├── page.tsx       # Home page
│   │   ├── rsvp/          # RSVP page
│   │   ├── gallery/       # Photo gallery
│   │   ├── our-story/     # Couple story
│   │   └── venue/         # Venue & events
│   └── layout.tsx         # Root layout with theme provider
│
├── components/
│   ├── ui/                # Base shadcn/ui components
│   ├── wedding/           # Wedding-specific components
│   │   ├── hero/          # Hero section variants
│   │   ├── countdown/     # Countdown timer
│   │   ├── rsvp/          # RSVP form
│   │   ├── gallery/       # Photo gallery
│   │   ├── timeline/      # Event timeline
│   │   └── guestbook/     # Guest book
│   ├── animations/        # Reusable animation wrappers
│   │   ├── FadeIn.tsx
│   │   ├── SlideUp.tsx
│   │   ├── StaggerContainer.tsx
│   │   └── PageTransition.tsx
│   └── templates/         # Wedding template compositions
│       ├── ElegantTemplate/
│       ├── RusticTemplate/
│       ├── ModernTemplate/
│       └── MinimalistTemplate/
│
├── lib/
│   ├── wedding-config.ts  # Wedding data schema & defaults
│   ├── themes.ts          # Template theme definitions
│   └── animations.ts      # Animation variants & presets
│
├── styles/
│   ├── globals.css
│   └── templates/         # Per-template CSS overrides
│
├── types/
│   └── wedding.ts         # Wedding data TypeScript types
│
├── docs/
│   ├── project-overview-pdr.md    # Vision, features, requirements
│   ├── codebase-summary.md         # Structure & technologies
│   ├── code-standards.md           # Coding conventions
│   ├── system-architecture.md      # Architecture & data flow
│   ├── project-roadmap.md          # Development phases
│   └── design-guidelines.md        # Design & animation guidelines
│
└── .claude/               # Claude Code & agent configuration
```

## Quick Start

### Prerequisites
- Node.js 18+
- npm, yarn, or pnpm
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/wedding-core/wedding-core.git
cd wedding-core

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Creating Your Wedding Website

1. **Configure Your Wedding Data** (`lib/wedding-config.ts`):
   ```typescript
   export const weddingConfig = {
     couple: { name: "Jane & John", date: "2024-06-15" },
     venue: { name: "The Garden", location: "City, State" },
     // ... more details
   };
   ```

2. **Choose a Template** (`app/layout.tsx`):
   ```typescript
   import { ElegantTemplate } from '@/components/templates/ElegantTemplate';
   // or RusticTemplate, ModernTemplate, MinimalistTemplate
   ```

3. **Customize Colors & Fonts** (`lib/themes.ts`):
   Add your wedding colors, fonts, and branding preferences.

4. **Deploy** to Vercel, Netlify, or your preferred host.

## Documentation

- **[Project Overview & PDR](./docs/project-overview-pdr.md)** — Vision, features, requirements, and success metrics
- **[Codebase Summary](./docs/codebase-summary.md)** — Architecture, technologies, component patterns
- **[Code Standards](./docs/code-standards.md)** — TypeScript, Next.js, component naming, and conventions
- **[System Architecture](./docs/system-architecture.md)** — System design, data flow, template system
- **[Project Roadmap](./docs/project-roadmap.md)** — Development phases and milestones
- **[Design Guidelines](./docs/design-guidelines.md)** — Typography, colors, spacing, animations

## Development Workflow

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests
npm run test

# Lint code
npm run lint
```

## Contributing

We welcome contributions! Please see our [Code Standards](./docs/code-standards.md) for guidelines on:
- TypeScript strict mode
- Component sizing (< 200 lines)
- File naming conventions
- Testing expectations
- Commit message format

## License

MIT

## Support

For questions or issues, please open a GitHub issue or refer to our documentation at `./docs/`.

---

**Get started building beautiful wedding websites today!**
