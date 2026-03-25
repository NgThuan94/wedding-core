# wedding-core: Project Overview & PDR

**Project Name**: wedding-core
**Version**: 1.0.0-alpha
**Last Updated**: 2026-03-26
**Status**: Planning & Development Setup
**Type**: Next.js SaaS/Open-Source Platform

## Executive Summary

**wedding-core** is a modern Next.js platform for creating beautiful, customizable wedding websites. It combines a flexible template system, reusable wedding-specific components, and an elegant animation framework to empower couples and developers to build stunning wedding websites quickly. The platform serves as both a SaaS foundation and an open-source framework for customization.

## Project Purpose

### Vision
Enable couples and wedding professionals to create beautiful, personalized wedding websites without technical expertise, while providing developers with a powerful, extensible foundation for wedding website projects.

### Mission
Provide a production-ready platform that:
- Makes beautiful wedding websites accessible to non-technical users
- Provides developers with a customizable foundation for wedding projects
- Delivers consistent, elegant user experiences across all devices
- Emphasizes performance, accessibility, and security
- Supports both SaaS and open-source deployment models

### Value Proposition
- **4 Professional Templates**: Elegant, Rustic, Modern, Minimalist designs included
- **Reusable Components**: RSVP forms, galleries, countdowns, timelines pre-built
- **Elegant Animations**: Smooth Framer Motion animations built-in
- **Type-Safe**: Full TypeScript support with strict mode
- **Mobile-First**: Responsive, beautiful on all devices
- **Easy to Deploy**: Single-click deployment to Vercel
- **Customizable**: Change colors, fonts, and content via config

## Target Users

### Primary Users
1. **Couples Planning Weddings**: Want a professional website, no technical skills needed
2. **Wedding Planners**: Need to create customer websites quickly
3. **Photographers & Vendors**: Building wedding portfolio sites
4. **Developers**: Creating custom wedding projects or offering services

### Secondary Users
1. **Event Agencies**: Using as basis for event websites
2. **Open Source Contributors**: Extending the platform
3. **Web Agencies**: Using as client project foundation

## Core Features & Requirements

### 1. Template System

**Requirement**: Provide 4 distinct, professionally-designed wedding website templates.

**Templates:**
- **Elegant** — Sophisticated serif typography, gold accents, refined animations
- **Rustic** — Warm earth tones, organic textures, natural styling
- **Modern** — Clean sans-serif, bold colors, contemporary layout
- **Minimalist** — Spacious design with focus on content

**Specs:**
- Each template is fully functional as a standalone website
- Templates are swappable via configuration
- All templates support the same wedding data structure
- Fully responsive (mobile, tablet, desktop)
- Template switching preserves wedding data

### 2. Component Library

**Requirement**: Provide reusable, composable wedding-specific UI components.

**Core Components:**
- Hero sections with multiple designs
- Countdown timer with animations
- RSVP form with validation
- Photo gallery with lightbox
- Event timeline visualization
- Guest book functionality
- Couple story sections
- Venue information display
- Guest list display
- Navigation headers

**Specs:**
- Full TypeScript with strict mode
- Composable and customizable
- Accessible (WCAG 2.1 AA compliant)
- Mobile-first responsive design
- Sensible defaults, highly customizable

### 3. Animation System

**Requirement**: Elegant, performant animations using Framer Motion.

**Animation Types:**
- Page transitions and route animations
- Scroll-triggered animations (fade-in, slide-up, stagger)
- Hero animations (parallax, floating elements)
- Hover states and interactive feedback
- Component reveals and staggered lists
- Motion-safe variants (respects prefers-reduced-motion)

**Specs:**
- Reusable Framer Motion variants
- Consistent timing (150-500ms)
- Performance target: 60fps
- No negative impact on Core Web Vitals

### 4. Wedding Data Layer

**Requirement**: CMS-like data layer for wedding details.

**Data Includes:**
- Couple information and story
- Wedding date, time, location, venue
- Events (ceremony, reception, etc.)
- Gallery images with captions
- Guest list and RSVP tracking
- Accommodation and travel info
- Registry/gift information
- Theme customization settings

**Specs:**
- Type-safe TypeScript configuration
- Support for static config, JSON, and headless CMS
- Consistent schema across templates
- Data validation with TypeScript
- Reactive updates to components

### 5. Customization & Theming

**Requirement**: Allow customization of colors, fonts, images, and content.

**Customizable Elements:**
- Color palettes (primary, secondary, accent, text, background)
- Typography (heading and body fonts, sizes, weights)
- Spacing and layout proportions
- Images (hero, couple, venue, gallery)
- Content (text, names, dates, locations)
- Animation intensity (fast, normal, slow)

**Specs:**
- Configuration-based customization (no code required)
- TypeScript type safety for values
- Tailwind CSS custom properties
- Fallback defaults for all values
- Clear documentation of options

### 6. Responsive Design

**Requirement**: Fully responsive websites working on all devices.

**Breakpoints:**
- Mobile: 320px - 640px
- Tablet: 641px - 1024px
- Desktop: 1025px+

**Specs:**
- Mobile-first CSS approach
- Touch-friendly elements (min 44x44px)
- Readable text (16px min on mobile)
- Mobile network optimized
- Web and mobile web friendly

---

## Non-Functional Requirements

### Performance
- **Core Web Vitals**: LCP < 2.5s, FID < 100ms, CLS < 0.1
- **Time to Interactive**: < 3s on fast 4G, < 5s on slow 4G
- **Bundle Size**: Main bundle < 150KB (gzipped)
- **Image Optimization**: Next.js Image component

### Security
- No sensitive guest data in client code
- CSRF protection for forms
- Input validation and sanitization
- Secure headers (CSP, X-Frame-Options)

### Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader friendly
- Color contrast ≥ 4.5:1 for text
- Motion-safe animations

### Scalability
- Support 50,000+ concurrent visitors
- Handle guest lists of 1000+ guests
- Static export option for high traffic

### Reliability
- 99.9% uptime on Vercel
- Automated backups for guest data
- Graceful error handling

---

## Success Metrics

### User Adoption
- 100+ websites created (SaaS) or 500+ GitHub stars (open-source)
- 50+ community contributions
- 80%+ user retention

### User Satisfaction
- 4.5+ star rating
- 90%+ would recommend

### Technical Performance
- Core Web Vitals passing on all templates
- 100/100 Lighthouse score achievable
- < 2 second deploy time

---

## Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 3.x
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion 10.x
- **Fonts**: Cormorant Garant, Inter
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Testing**: Vitest + React Testing Library
- **Deployment**: Vercel (primary), Netlify (alternative)

---

## Development Phases

### Phase 1: Foundation (Week 1-2)
- Next.js 14 setup
- Base layout and typography
- Color system and Tailwind config
- Type definitions

### Phase 2: Core Components (Week 3-4)
- Hero section components
- Countdown timer
- RSVP form
- Photo gallery

### Phase 3: Template System (Week 5-7)
- Elegant template
- Rustic template
- Modern template
- Minimalist template

### Phase 4: Animation System (Week 8-9)
- Framer Motion integration
- Page transitions
- Scroll animations
- Component reveals

### Phase 5: Advanced Features (Week 10-12)
- Guest management
- Event timeline
- Guest book
- Venue information

### Phase 6: Polish & Launch (Week 13-16)
- SEO optimization
- Performance tuning
- Accessibility testing
- Deployment guide

---

## Risks & Mitigation

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| Large gallery performance issues | Medium | High | Image optimization, pagination, lazy loading |
| Template customization complexity | Medium | Medium | Clear docs, config wizard |
| Animation mobile performance | Low | Medium | Motion-safe variants, testing |
| RSVP data loss | Low | High | Automated backups, error handling |
| Accessibility gaps | Medium | High | WCAG testing, automated checks |

---

## Definition of Done

- All 4 templates fully functional
- Core components implemented and tested
- Animation system working smoothly
- Full TypeScript coverage
- Complete documentation
- WCAG 2.1 AA compliance verified
- Core Web Vitals passing
- 80%+ test coverage
- Deployed and accessible
- README and quick start guide complete

---

**Document Version**: 1.0
**Last Updated**: 2026-03-26
