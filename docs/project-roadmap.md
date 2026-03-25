# wedding-core: Project Roadmap

**Last Updated**: 2026-03-26
**Current Version**: 1.0.0-alpha
**Project Type**: Next.js Wedding Website Platform

## Executive Summary

wedding-core is a modern Next.js platform for creating beautiful wedding websites. This roadmap outlines the development phases from foundation to launch, with a focus on delivering a complete, production-ready platform that serves both non-technical couples and developers.

---

## Phase Overview

### Phase 1: Foundation (Planning → Development)
**Status**: ✅ Complete
**Estimated Duration**: 2 weeks
**Progress**: 100%

Establish the core Next.js project structure, base styling system, and foundational components.

**Key Objectives**:
- Set up Next.js 14 with TypeScript strict mode ✅
- Configure Tailwind CSS with custom properties for theming ✅
- Establish base component library (buttons, cards, inputs) ✅
- Create wedding configuration schema and types ✅
- Set up development environment and tooling ✅

**Deliverables**:
- Next.js app with App Router structure ✅
- Tailwind CSS configuration with theme variables ✅
- Base UI component library (shadcn/ui integration) ✅
- TypeScript types for wedding data ✅
- Documentation for local development setup ✅

**Success Criteria**:
- Dev server runs without errors ✅
- Base components render correctly ✅
- TypeScript strict mode enabled ✅
- Documentation complete ✅

**Implementation Details** (March 26, 2026):
- Next.js 14.2.35 initialized with App Router
- TypeScript strict mode fully configured
- Tailwind CSS 3.x with custom properties for 3 templates (romantic, modern, elegant)
- shadcn/ui components: Button, Card, Input, Label, Dialog, Form
- Google Fonts integrated: Playfair Display, Lora, Montserrat, Inter, Cormorant Garamond
- Font variables system in lib/fonts.ts with typography utilities
- ESLint + Prettier configured and working
- Build passes with zero errors
- App layout configured with template switching support via data-template attribute

---

### Phase 2: Core Components (2 weeks)
**Status**: 🔲 Not Started
**Estimated Duration**: 2 weeks
**Progress**: 0%

Build essential wedding website components that will be used across all templates.

**Key Objectives**:
- Implement hero section with image background and text overlay
- Build countdown timer component (days, hours, minutes, seconds)
- Create RSVP form with validation
- Implement photo gallery with lightbox
- Set up animation system with Framer Motion

**Deliverables**:
- HeroSection component (4 variants for templates)
- CountdownTimer component with useCountdown hook
- RSVPForm component with Zod validation
- Gallery component with Lightbox
- Animation wrapper components (FadeIn, SlideUp, etc.)

**Success Criteria**:
- All components render correctly
- RSVP form validates input
- Countdown timer calculates correctly
- Gallery lightbox works on mobile
- All animations perform smoothly (60fps)

---

### Phase 3: Template System (3 weeks)
**Status**: 🔲 Not Started
**Estimated Duration**: 3 weeks
**Progress**: 0%

Implement 4 distinct wedding website templates, each with unique aesthetic and design language.

**Key Objectives**:
- Build Elegant template (serif, gold accents, refined)
- Build Rustic template (warm tones, organic, natural)
- Build Modern template (sans-serif, bold, contemporary)
- Build Minimalist template (spacious, refined, focused)
- Implement template switching via configuration
- Define CSS custom properties per template

**Deliverables**:
- ElegantTemplate component with all sections
- RusticTemplate component with all sections
- ModernTemplate component with all sections
- MinimalistTemplate component with all sections
- Theme CSS files for each template
- Template configuration system

**Success Criteria**:
- All 4 templates display correctly
- Each template has distinct visual identity
- Template switching works via config
- Responsive design works on all breakpoints
- No CSS conflicts between templates

---

### Phase 4: Animation System (2 weeks)
**Status**: 🔲 Not Started
**Estimated Duration**: 2 weeks
**Progress**: 0%

Enhance platform with elegant, performant animations using Framer Motion.

**Key Objectives**:
- Implement page transition animations
- Build scroll-triggered animations with useInView
- Create hero section parallax effects
- Build staggered list animations
- Implement motion-safe variants for accessibility
- Optimize animation performance

**Deliverables**:
- PageTransition animation wrapper
- ScrollAnimation wrapper with useInView
- Parallax component for hero sections
- StaggerContainer for list animations
- Animation variants library (lib/animations.ts)
- Motion-safe variants for accessibility

**Success Criteria**:
- All animations run at 60fps
- Page transitions are smooth
- Scroll animations trigger at correct points
- Animations respect prefers-reduced-motion
- Performance benchmarks met (Core Web Vitals passing)

---

### Phase 5: Advanced Features (3 weeks)
**Status**: 🔲 Not Started
**Estimated Duration**: 3 weeks
**Progress**: 0%

Add sophisticated features for complete wedding website experience.

**Key Objectives**:
- Implement event timeline component
- Build guest book functionality
- Create couple story section with media
- Add venue and location information
- Implement guest list display (if enabled)
- Build event information sections

**Deliverables**:
- EventTimeline component
- GuestBook component with form
- CoupleStory section component
- VenueInfo component with map
- GuestList component
- Navigation and footer components

**Success Criteria**:
- All new components integrate smoothly
- Data flows correctly from configuration
- Mobile responsiveness verified
- User interactions work as expected
- Forms validate correctly

---

### Phase 6: Content & CMS (2 weeks)
**Status**: 🔲 Not Started
**Estimated Duration**: 2 weeks
**Progress**: 0%

Provide multiple ways to configure wedding content.

**Key Objectives**:
- Create example wedding-config.ts with sample data
- Build configuration wizard/guide
- Plan headless CMS integration (Contentful/Sanity)
- Create data validation schemas
- Write content management documentation

**Deliverables**:
- wedding-config.example.ts with complete sample
- Configuration documentation
- Data validation schemas (Zod)
- Optional CMS adapter code (if pursuing SaaS)
- Content management guidelines

**Success Criteria**:
- Example config is comprehensive and clear
- Developers can easily customize content
- Data validation catches errors
- Documentation is beginner-friendly

---

### Phase 7: Polish & Quality (2 weeks)
**Status**: 🔲 Not Started
**Estimated Duration**: 2 weeks
**Progress**: 0%

Ensure production-ready quality and performance.

**Key Objectives**:
- Optimize images and bundle size
- Implement SEO improvements (meta tags, Open Graph)
- Ensure WCAG 2.1 AA accessibility compliance
- Run Lighthouse audits and optimize
- Write comprehensive test suite
- Create deployment guide

**Deliverables**:
- Optimized build with < 150KB main bundle
- SEO meta tags and Open Graph images
- Accessibility audit report (WCAG 2.1 AA)
- Lighthouse scores (all green)
- 80%+ test coverage with Vitest
- Deployment guide (Vercel, Netlify, etc.)

**Success Criteria**:
- Core Web Vitals all pass
- Lighthouse score 90+ on all pages
- WCAG 2.1 AA compliance verified
- 80%+ code coverage
- Bundle size under limits

---

### Phase 8: Launch & Documentation (2 weeks)
**Status**: 🔲 Not Started
**Estimated Duration**: 2 weeks
**Progress**: 0%

Launch platform and provide comprehensive documentation.

**Key Objectives**:
- Finalize all documentation
- Create quick start guide
- Record video tutorials (optional)
- Set up GitHub repository and CI/CD
- Create deployment checklist
- Plan community/marketing strategy

**Deliverables**:
- Comprehensive README
- Quick start guide (5 minutes to first website)
- Video tutorials (optional)
- GitHub repository with CI/CD
- Deployment guide for Vercel/Netlify
- Community engagement plan

**Success Criteria**:
- Documentation is complete and clear
- First-time users can deploy in < 10 minutes
- GitHub repository is public and maintained
- CI/CD pipeline is working
- Community engagement plan is ready

---

## Timeline Summary

| Phase | Duration | Status |
|-------|----------|--------|
| Phase 1: Foundation | 2 weeks | ✅ Complete |
| Phase 2: Core Components | 2 weeks | 🔲 Not Started |
| Phase 3: Template System | 3 weeks | 🔲 Not Started |
| Phase 4: Animation System | 2 weeks | 🔲 Not Started |
| Phase 5: Advanced Features | 3 weeks | 🔲 Not Started |
| Phase 6: Content & CMS | 2 weeks | 🔲 Not Started |
| Phase 7: Polish & Quality | 2 weeks | 🔲 Not Started |
| Phase 8: Launch & Documentation | 2 weeks | 🔲 Not Started |
| **Total** | **18 weeks** | **~4 months** |

---

## Key Milestones

- **Milestone 1** (End of Phase 1): Development environment ready, base components exist ✅ **COMPLETED March 26, 2026**
- **Milestone 2** (End of Phase 3): All 4 templates fully functional
- **Milestone 3** (End of Phase 5): Feature-complete wedding website platform
- **Milestone 4** (End of Phase 7): Production-ready with all quality gates passed
- **Milestone 5** (End of Phase 8): Launch! Platform available to public

---

## Feature Roadmap

### Priority 1 (MVP - Phases 1-3)
- ✅ Next.js 14 setup
- ✅ Base components
- ✅ 4 templates (Elegant, Rustic, Modern, Minimalist)
- ✅ RSVP form
- ✅ Photo gallery
- ✅ Countdown timer
- ✅ Configuration system

### Priority 2 (Core - Phases 4-5)
- ✅ Animations (Framer Motion)
- ✅ Event timeline
- ✅ Guest book
- ✅ Couple story
- ✅ Venue information
- ✅ Mobile responsiveness

### Priority 3 (Polish - Phases 6-7)
- ✅ Content management
- ✅ SEO optimization
- ✅ Accessibility (WCAG 2.1 AA)
- ✅ Performance optimization
- ✅ Test coverage (80%+)
- ✅ Deployment guides

### Priority 4 (Future/Post-Launch)
- 📋 Multi-language support (i18n)
- 📋 Headless CMS integration (Contentful, Sanity)
- 📋 Admin dashboard
- 📋 Guest management system
- 📋 Email notifications
- 📋 Social media integration
- 📋 Analytics dashboard
- 📋 Ecommerce integration (registry, gifts)
- 📋 Live updates (ISR improvements)
- 📋 Custom domain support (SaaS)

---

## Dependencies & Prerequisites

### Technology Dependencies
- Next.js 14+
- React 18+
- TypeScript 5+
- Tailwind CSS 3.x
- Framer Motion 10.x

### External Services (if pursuing SaaS)
- Vercel (for deployment)
- Headless CMS (Contentful/Sanity, optional)
- Database (Supabase/Firebase, optional)
- Email service (Sendgrid/Mailgun, optional)

### Skills/Resources Needed
- React/Next.js expertise
- TypeScript knowledge
- Tailwind CSS proficiency
- Animation and UX design sense
- Testing (Vitest, React Testing Library)

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| Animation performance issues on mobile | Medium | Medium | Performance testing, motion-safe variants |
| Complexity of 4 templates | Medium | Medium | Component reuse, CSS custom properties |
| Scope creep | High | High | Strict phase adherence, MVP focus |
| RSVP backend complexity | Low | Medium | Keep optional, provide guides for options |
| SEO/accessibility gaps | Medium | High | Automated testing, expert review |

---

## Success Metrics

### Launch Readiness
- [ ] All phases 1-7 complete
- [ ] 80%+ test coverage
- [ ] Core Web Vitals all pass
- [ ] WCAG 2.1 AA compliance verified
- [ ] Documentation complete
- [ ] Deployment guide tested end-to-end

### Post-Launch (First 3 Months)
- **Adoption**: 100+ websites created or 500+ GitHub stars
- **Quality**: 4.5+ user rating, 90%+ satisfaction
- **Performance**: Core Web Vitals passing on all templates
- **Community**: 50+ GitHub stars, 20+ community contributions

---

## Next Steps (Before Starting Phase 1)

1. **Setup Development Environment**
   - Clone/initialize Next.js 14 project
   - Configure TypeScript strict mode
   - Set up Git and GitHub repository
   - Configure pre-commit hooks

2. **Create Project Structure**
   - Create all directories (app, components, lib, types, styles)
   - Create example files with comments
   - Set up linting and formatting

3. **Document Requirements**
   - Finalize wedding-config TypeScript schema
   - Document component APIs
   - Create development guidelines

4. **Team Alignment**
   - Review and approve roadmap
   - Assign responsibilities
   - Set sprint schedule

---

**Document Version**: 1.1
**Last Updated**: 2026-03-26
**Next Review Date**: After Phase 2 completion (April 9, 2026 estimated)
