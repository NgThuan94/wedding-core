# wedding-core: Project Changelog

**Project Version**: 1.0.0-alpha
**Last Updated**: 2026-03-26

All notable changes to wedding-core are documented in this file. This changelog follows the [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) format and adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0-alpha] — 2026-03-26 — Phase 1: Foundation Complete

### Added

#### Project Setup
- Initialized Next.js 14.2.35 project with TypeScript strict mode enabled
- Configured App Router as the primary routing mechanism
- Set up comprehensive development environment with ESLint and Prettier

#### Styling & Theme System
- Implemented Tailwind CSS 3.x with custom CSS properties for theming
- Created 3 wedding template themes: Romantic, Modern, Elegant
- Defined CSS custom properties in `styles/globals.css` with `[data-template="..."]` selectors
- Theme variables include: colors (primary, secondary, accent), fonts, spacing, effects

#### Typography System
- Integrated Google Fonts: Playfair Display, Lora, Montserrat, Inter, Cormorant Garamond
- Created `lib/fonts.ts` with centralized font variable exports
- Configured font-family declarations for heading and body text across all templates
- Ensured font loading optimization via Next.js `next/font/google`

#### Component Library (shadcn/ui)
- Created base UI components manually: Button, Card, Input, Label, Dialog, Form
- All components follow shadcn/ui design patterns with Tailwind CSS
- Components fully styled and ready for template implementations
- Maintained component accessibility standards (ARIA labels, semantic HTML)

#### Utilities & Tools
- Created `lib/utils.ts` with `cn()` utility for conditional Tailwind class composition
- Implemented font variable system for consistent typography across components
- Set up absolute import paths using `@/` alias in tsconfig.json

#### Layout & Configuration
- Configured root layout in `app/layout.tsx` with font variables and template support
- Added `data-template="romantic"` as default template selector in root HTML element
- Implemented layout structure ready for nested pages and dynamic routing

#### Documentation
- Created comprehensive code standards documentation (`docs/code-standards.md`)
- Updated project overview and PDR (`docs/project-overview-pdr.md`)
- Updated system architecture documentation (`docs/system-architecture.md`)
- Created project roadmap with 8 phases (`docs/project-roadmap.md`)

#### Build & Quality
- Next.js build passes with zero errors
- TypeScript compilation successful with strict mode enforced
- Linting configured and ready for use
- Code formatting configured with Prettier

### Changed

- Updated project roadmap: Phase 1 status changed from "Planning" to "Complete"
- Updated project status in overview from "Planning & Development Setup" to "Foundation Complete"

### Technical Stack

**Confirmed Dependencies**:
- Next.js 14.2.35
- React 18.x
- TypeScript 5.x (strict mode)
- Tailwind CSS 3.x
- ESLint & Prettier
- shadcn/ui (component library)

**Future Dependencies** (from roadmap):
- Framer Motion 10.x (animations, Phase 4)
- React Hook Form (form handling, Phase 2)
- Zod (validation, Phase 2)
- Vitest (testing, Phase 7)

### Notes

- Phase 1 completed in single iteration with manual project initialization
- Project structure ready for Phase 2: Core Components (hero, countdown, RSVP, gallery)
- All foundation objectives met ahead of estimated timeline
- Next phase focuses on reusable wedding-specific components

---

## Versioning

- **1.0.0-alpha**: Actively developing core features (Phases 1-8)
- **1.0.0-beta**: Feature-complete, in testing and optimization
- **1.0.0**: Launch-ready version

---

## How to Contribute

When adding changes to this file:

1. Add new entries to the top under an `[Unreleased]` section
2. Use sections: Added, Changed, Deprecated, Removed, Fixed, Security
3. Link version headers to GitHub compare pages (if public)
4. Update Last Updated date in header

---

**Document Version**: 1.0
**Changelog Format**: Keep a Changelog v1.0.0
**Versioning Scheme**: Semantic Versioning
