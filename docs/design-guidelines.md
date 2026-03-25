# wedding-core: Design Guidelines

**Last Updated**: 2026-03-26
**Version**: 1.0.0-alpha
**Focus**: Wedding Aesthetics, Typography, Color, Animation

## Overview

These design guidelines ensure all wedding-core templates maintain visual excellence, emotional resonance, and user-focused elegance. Whether a couple chooses Elegant, Rustic, Modern, or Minimalist, they'll experience a cohesive, beautiful platform that celebrates their unique love story.

---

## Design Philosophy

### Core Principles

1. **Elegance Through Simplicity** — Avoid clutter; let content shine
2. **Emotional Connection** — Design should evoke joy, warmth, and celebration
3. **Timelessness** — Avoid trends; choose designs that age well
4. **Accessibility** — Beautiful design is useless if people can't use it
5. **Performance First** — Beauty that loads slowly isn't beautiful
6. **Responsive by Default** — Perfect on all device sizes

### Design Values

- **Refined**: Sophisticated without being pretentious
- **Warm**: Inviting and welcoming to all guests
- **Intentional**: Every design decision has a purpose
- **Accessible**: Usable by everyone, regardless of ability
- **Fast**: Loads instantly, animates smoothly

---

## Typography

### Typeface Selections

#### Elegant Template
- **Heading Font**: Cormorant Garant (serif)
  - Weight: 400 (regular), 500 (medium), 700 (bold)
  - Use case: Couple names, section titles, prominent text
  - Emotion: Sophisticated, timeless, luxurious

- **Body Font**: Inter (sans-serif)
  - Weight: 400 (regular), 500 (medium)
  - Use case: Body text, descriptions, all content
  - Emotion: Modern, readable, clean

#### Rustic Template
- **Heading Font**: Playfair Display or Cormorant Garant (serif)
  - Weight: 700 (bold) for warmth
  - Use case: Section headings, call-to-action text
  - Emotion: Warm, organic, inviting

- **Body Font**: Merriweather or Lora (serif)
  - Weight: 400 (regular), 500 (medium)
  - Use case: Body text, narrative content
  - Emotion: Warm, traditional, comfortable

#### Modern Template
- **Heading Font**: Poppins or Montserrat (sans-serif)
  - Weight: 600 (semibold), 700 (bold)
  - Use case: Headings, titles, accents
  - Emotion: Contemporary, bold, friendly

- **Body Font**: Inter or Roboto (sans-serif)
  - Weight: 400 (regular), 500 (medium)
  - Use case: All body content
  - Emotion: Clean, efficient, modern

#### Minimalist Template
- **Heading Font**: Cormorant Garant or Playfair Display (serif)
  - Weight: 400 (regular) for simplicity
  - Use case: Only essential headings
  - Emotion: Refined, understated, elegant

- **Body Font**: Inter or Helvetica Neue (sans-serif)
  - Weight: 400 (regular), 500 (medium)
  - Use case: All content
  - Emotion: Simple, readable, timeless

### Typography Hierarchy

#### Heading Sizes

| Level | Size (Desktop) | Size (Mobile) | Use Case |
|-------|---|---|---|
| H1 | 48px | 28px | Couple names, hero title |
| H2 | 36px | 24px | Section titles |
| H3 | 28px | 20px | Subsection titles |
| H4 | 24px | 18px | Card titles, event names |
| Body | 16px | 16px | Main text (min. 16px for mobile) |
| Small | 14px | 14px | Captions, meta information |

#### Line Height

- **Headings**: 1.2 (tight, professional)
- **Body Text**: 1.6 (generous, readable)
- **Small Text**: 1.5 (readable at smaller size)

#### Letter Spacing

- **Headings**: 0.5px to 1px (adds elegance)
- **Body Text**: 0px (normal)
- **All Caps**: 2px (formal, spread out)

### Font Pairing Guidelines

- **Serif + Sans**: Use serif for headings (emotion), sans for body (readability)
- **Weight Contrast**: Pair light headings with readable body weight
- **Size Contrast**: Create clear visual hierarchy with size differences
- **Consistency**: Stick to chosen fonts; avoid mixing too many typefaces

---

## Color System

### Elegant Template

**Primary Palette**:
- **Primary**: `#FFD700` (Gold) — Accents, highlights, CTAs
- **Secondary**: `#2C2C2C` (Dark Gray) — Text, backgrounds
- **Accent**: `#C0C0C0` (Silver) — Borders, subtle details
- **Background**: `#FAFAF8` (Off-White) — Page background
- **Text**: `#1A1A1A` (Near-Black) — Body text

**Usage**:
```css
:root {
  --color-primary: #FFD700;
  --color-secondary: #2C2C2C;
  --color-accent: #C0C0C0;
  --color-bg: #FAFAF8;
  --color-text: #1A1A1A;
}
```

**Application**:
- Gold: Hero CTA button, accents, highlights
- Dark Gray: Navigation, section titles
- Silver: Divider lines, subtle borders
- Off-White: Page background, card backgrounds

### Rustic Template

**Primary Palette**:
- **Primary**: `#8B5A3C` (Saddle Brown) — Warm, earthy foundation
- **Secondary**: `#F5DEB3` (Wheat) — Light, inviting backgrounds
- **Accent**: `#D2691E` (Chocolate) — Warmth, emphasis
- **Background**: `#FFF8F0` (Floral White) — Soft, warm base
- **Text**: `#3E2723` (Dark Brown) — Deep, warm text

**Usage**:
```css
:root {
  --color-primary: #8B5A3C;
  --color-secondary: #F5DEB3;
  --color-accent: #D2691E;
  --color-bg: #FFF8F0;
  --color-text: #3E2723;
}
```

**Application**:
- Brown: Primary navigation, section titles, CTAs
- Wheat: Backgrounds, card backgrounds
- Chocolate: Hover states, emphasis
- Warm White: Page background

### Modern Template

**Primary Palette**:
- **Primary**: `#E63946` (Vibrant Red) — Bold, energetic, modern
- **Secondary**: `#457B9D` (Steel Blue) — Professional, calming
- **Accent**: `#F1FAEE` (Off-White) — Clean, contemporary
- **Background**: `#FFFFFF` (Pure White) — Clean, minimal
- **Text**: `#1D3557` (Dark Blue) — Professional, readable

**Usage**:
```css
:root {
  --color-primary: #E63946;
  --color-secondary: #457B9D;
  --color-accent: #F1FAEE;
  --color-bg: #FFFFFF;
  --color-text: #1D3557;
}
```

**Application**:
- Red: CTAs, accents, highlights
- Blue: Headlines, secondary buttons
- Off-White: Subtle backgrounds
- Pure White: Card backgrounds, clean sections

### Minimalist Template

**Primary Palette**:
- **Primary**: `#000000` (Black) — Essential, powerful
- **Secondary**: `#FFFFFF` (White) — Clean, spacious
- **Accent**: `#808080` (Gray) — Subtle, refined
- **Background**: `#FFFFFF` (Pure White) — Spacious, minimal
- **Text**: `#000000` (Black) — Clear, high contrast

**Usage**:
```css
:root {
  --color-primary: #000000;
  --color-secondary: #FFFFFF;
  --color-accent: #808080;
  --color-bg: #FFFFFF;
  --color-text: #000000;
}
```

**Application**:
- Black: Headlines, essential elements
- White: Spacious backgrounds
- Gray: Borders, supporting elements
- High contrast: Maximum readability

### Color Accessibility

**WCAG AA Compliance** (minimum 4.5:1 contrast for text):

| Combination | Contrast Ratio | WCAG |
|---|---|---|
| Black text on White background | 21:1 | AAA |
| Dark Gray text on Off-White | 8.5:1 | AAA |
| Brown text on Wheat | 5.2:1 | AA |
| Red text on White | 4.5:1 | AA |

**Best Practices**:
- Test color combinations with accessibility tools
- Avoid red-green color distinctions alone
- Use color + text/icons for information (not color only)
- Ensure interactive elements have sufficient contrast

---

## Spacing & Layout

### Spacing Scale

Use consistent spacing intervals:

```css
--space-xs: 4px;
--space-sm: 8px;
--space-md: 16px;    /* Base unit */
--space-lg: 24px;
--space-xl: 32px;
--space-2xl: 48px;
--space-3xl: 64px;
--space-4xl: 96px;
--space-5xl: 128px;
```

**Application Rules**:
- Use multiples of 4px for pixel-perfect alignment
- Vertical rhythm: use consistent spacing between sections
- Horizontal rhythm: match left-right padding
- Keep breathing room around content

### Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 639px) {
  /* 320px - 639px */
  --space-md: 12px;  /* Reduce slightly on mobile */
  font-size: 16px;
}

/* Tablet */
@media (min-width: 640px) and (max-width: 1023px) {
  /* 640px - 1023px */
  --space-md: 16px;
}

/* Desktop */
@media (min-width: 1024px) {
  /* 1024px+ */
  --space-md: 20px;
}
```

### Container Width

- **Mobile**: Full width with 16px padding on sides
- **Tablet**: 640px max-width container
- **Desktop**: 1200px max-width container
- **Ultra-wide**: 1400px max-width (optional)

### Padding & Margins

**Section Padding**:
- Mobile: 24px top/bottom, 16px left/right
- Tablet: 40px top/bottom, 24px left/right
- Desktop: 60px top/bottom, 32px left/right

**Element Spacing**:
- Heading to paragraph: 16px
- Paragraph to paragraph: 24px
- Card padding: 24px
- List item spacing: 12px

---

## Animation Guidelines

### Animation Principles

1. **Purposeful** — Every animation serves a purpose (inform, delight, guide)
2. **Timely** — Animations complete in 150-600ms (not too slow/fast)
3. **Subtle** — Don't distract; enhance the experience
4. **Accessible** — Respect `prefers-reduced-motion` setting
5. **Performant** — Always 60fps (use transforms/opacity only)

### Timing Standards

| Animation Type | Duration | Easing |
|---|---|---|
| Micro-interactions (hover) | 150-200ms | ease-out |
| Page transitions | 300-400ms | ease-out |
| Scroll reveals | 400-600ms | ease-out |
| Complex animations | 600-800ms | ease-out |

**General Rule**: Slower = more elegant; Faster = more energetic

### Easing Functions

```typescript
// cubic-bezier presets for Framer Motion
const easing = {
  easeOut: [0.33, 1, 0.68, 1],        // Fast end: feels responsive
  easeIn: [0.32, 0, 0.67, 0],         // Slow start: important entrance
  easeInOut: [0.37, 0, 0.63, 1],      // Balanced: natural movement
  smooth: [0.25, 0.46, 0.45, 0.94],   // Custom: tailored smoothness
};
```

### Common Animation Patterns

#### 1. Fade In
```typescript
const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};
```
Use for: Text reveals, section entrance, content reveal

#### 2. Slide Up
```typescript
const slideUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
```
Use for: List items, card entrance, footer reveals

#### 3. Stagger Container
```typescript
const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};
```
Use for: Lists, galleries, multiple item reveals

#### 4. Hover Scale
```typescript
whileHover={{ scale: 1.05 }}
transition={{ duration: 0.2 }}
```
Use for: Buttons, cards, interactive elements

#### 5. Page Transition
```typescript
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
transition={{ duration: 0.3 }}
```
Use for: Route changes, page entrance/exit

### Animation Accessibility

**Respect Motion Preference**:
```typescript
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const getAnimationConfig = () => {
  if (reducedMotion.matches) {
    return { duration: 0 };  // No animation
  }
  return { duration: 0.6 };  // Normal animation
};
```

**No Auto-Play Animations** — User should trigger animations (scroll, interaction)

**Test on Mobile** — Performance must be verified on real devices

---

## Image Guidelines

### Aspect Ratios

| Use Case | Aspect Ratio | Example Sizes |
|---|---|---|
| Hero background | 16:9 | 1920x1080, 1440x810 |
| Couple photos | 4:3 or 1:1 | 800x600 or 600x600 |
| Gallery images | Variable | Optimize per image |
| Timeline events | 16:9 | 400x225 |
| Thumbnail/avatar | 1:1 | 200x200, 400x400 |

### Image Optimization

- **Format**: Use modern formats (WebP with JPEG fallback)
- **Compression**: Aim for < 200KB per image (use tools like TinyPNG)
- **Responsive**: Use `srcSet` for different breakpoints
- **Lazy Loading**: Load images below fold on demand
- **Next.js Image Component**: Handles all optimization automatically

**Quality Settings**:
- Hero images: 85-90% quality (visible at large size)
- Gallery images: 80-85% quality
- Thumbnails/avatars: 75-80% quality

### Photography Style

**Elegant Template**:
- Professional, posed photography
- Warm, golden-hour lighting
- Shallow depth of field
- Clean, uncluttered backgrounds
- Emotional, intimate moments

**Rustic Template**:
- Natural, candid moments
- Soft, diffused sunlight
- Warm color grading
- Textured, organic backdrops
- Joyful, relaxed atmosphere

**Modern Template**:
- Sharp, well-lit photography
- Bright, clean backgrounds
- Contemporary styling
- Vibrant colors
- Energetic, celebratory mood

**Minimalist Template**:
- Simple, focused compositions
- Neutral backgrounds
- Essential elements only
- Elegant framing
- Calm, refined atmosphere

---

## Button & Link Styles

### Button States

**Default**:
- Background: Theme primary color
- Text: White or contrasting color
- Padding: 12px 24px (12px on mobile)
- Border Radius: 4px (modern) or 8px (rustic)

**Hover**:
- Background: Slightly darker shade
- Transform: Subtle scale (1.05) or lift effect
- Cursor: pointer
- Duration: 200ms

**Active**:
- Background: Even darker shade
- Opacity: Slightly reduced

**Disabled**:
- Background: 50% opacity
- Cursor: not-allowed
- Text: Greyed out

### Link Styles

- **Color**: Theme primary color
- **Underline**: Optional; recommend underline for clarity
- **Hover**: Color changes, underline appears
- **Focus**: Visible outline (2px solid) for keyboard navigation

---

## Accessibility Checklist

Before launching any template:

- [ ] Color contrast meets WCAG AA (4.5:1 minimum)
- [ ] All images have descriptive alt text
- [ ] Form labels are associated with inputs
- [ ] Keyboard navigation works (Tab through all interactive elements)
- [ ] Focus indicators are visible
- [ ] Motion respects `prefers-reduced-motion`
- [ ] Text is resizable (never use `user-select: none` on main content)
- [ ] Touch targets are at least 44x44px
- [ ] Page structure uses semantic HTML (h1, h2, main, nav, etc.)
- [ ] Color is not the only means of conveying information

---

## Mobile-First Design

### Mobile Considerations

- **Touch Targets**: Minimum 44x44px (about fingertip size)
- **Spacing**: Increase between interactive elements on mobile
- **Text Size**: Minimum 16px on mobile (prevents zoom-on-focus)
- **Viewport**: Set viewport meta tag for proper scaling
- **Orientation**: Test on both portrait and landscape
- **Safe Area**: Account for notches and home indicators

### Performance on Mobile

- **Image Size**: Serve appropriately sized images per device
- **Animation**: Test animations on real mobile devices (not just browser)
- **Bundle Size**: Keep JavaScript small for faster parsing
- **Font Loading**: Use font-display: swap to prevent invisible text
- **Network**: Test on slow 4G connections

---

## Design System Documentation

### For Developers

```markdown
## Button Component

### Props
- `variant`: 'primary' | 'secondary' | 'ghost' (default: 'primary')
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `disabled`: boolean (default: false)
- `onClick`: (e: React.MouseEvent) => void

### Examples
<Button variant="primary" size="lg">RSVP Now</Button>
<Button variant="secondary">Learn More</Button>
```

### Design Tokens

Document all design decisions:
- Colors (with hex and CSS variable)
- Typography (font family, sizes, weights)
- Spacing (base unit and scale)
- Border radius (by template)
- Box shadows (depth levels)
- Breakpoints (mobile, tablet, desktop)

---

## Template-Specific Notes

### Elegant
- Gold accents are key to identity
- Serif typography conveys sophistication
- White space is generous
- Animations are refined and smooth
- Maximum elegance with minimum ornamentation

### Rustic
- Warm, earth-tone palette
- Serif body font adds warmth
- Textured backgrounds okay
- Animations feel natural and organic
- Couple photos take center stage

### Modern
- Bold colors and clean lines
- Sans-serif throughout for clarity
- Geometric shapes
- Smooth, responsive animations
- Contemporary and forward-thinking

### Minimalist
- Essential elements only
- High contrast for clarity
- Generous white space
- Subtle animations only
- Focus on content, not decoration

---

**Document Version**: 1.0
**Last Updated**: 2026-03-26
**Status**: Ready for Development
