---
name: Kinetic Silence
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1b1b1b'
  on-surface-variant: '#4c4546'
  inverse-surface: '#303030'
  inverse-on-surface: '#f1f1f1'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5e5e63'
  on-secondary: '#ffffff'
  secondary-container: '#e0dfe4'
  on-secondary-container: '#626267'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a1c1d'
  on-tertiary-container: '#838486'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e3e2e7'
  secondary-fixed-dim: '#c7c6cb'
  on-secondary-fixed: '#1a1b1f'
  on-secondary-fixed-variant: '#46464b'
  tertiary-fixed: '#e2e2e4'
  tertiary-fixed-dim: '#c6c6c8'
  on-tertiary-fixed: '#1a1c1d'
  on-tertiary-fixed-variant: '#454749'
  background: '#f9f9f9'
  on-background: '#1b1b1b'
  surface-variant: '#e2e2e2'
  capybara-gold: '#A67C52'
  live-green: '#28CD41'
  surface-gray: '#FBFBFB'
typography:
  display-xl:
    fontFamily: Inter
    fontSize: 80px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-xl-mobile:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  body-md:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: '400'
    lineHeight: '1.5'
  body-italic:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: '400'
    lineHeight: '1.5'
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  metadata-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-page: 64px
  margin-mobile: 24px
  section-gap: 160px
  element-gap: 16px
---

## Brand & Style

This design system is built for Kimtong Peng’s personal portfolio, merging the clinical precision of Apple-inspired hardware design with a "Just Vibes" editorial playfulness. The personality is "The Sophisticated Generalist"—highly technical (AI/Engineering) yet fundamentally human and relaxed.

The style is **Minimalist / Modern**, characterized by:
- **Quiet Authority:** Large, bold typography and generous whitespace that suggests confidence.
- **Digital Craft:** Precise spacing and "squircle" geometry that feels premium and intentional.
- **Characterful Utility:** The inclusion of ASCII art and monospace elements to honor the "capybara" theme and engineering roots without breaking the premium aesthetic.
- **Approachability:** Soft grays and "vibey" italic accents to ensure the professional tone remains welcoming.

## Colors

The palette is rooted in monochromatic high contrast to reflect a premium, tech-forward aesthetic.

- **Primary Black (#000000):** Used for primary headings, body text, and heavy structural elements.
- **Secondary Gray (#6E6E73):** Used for metadata, secondary labels, and supporting text to create visual hierarchy.
- **Tertiary Surface (#F5F5F7):** The standard background for container elements and subtle section differentiates.
- **Accent - Capybara Gold (#A67C52):** A low-frequency accent color derived from the mascot, used only for specific "personality" highlights or subtle icons.
- **Accent - Live Green (#28CD41):** Strictly reserved for status indicators (e.g., "Now Live").

## Typography

Typography is the primary driver of the "Apple-style" aesthetic. It relies on Inter for its clean, Swiss-influenced proportions and JetBrains Mono for technical data.

- **High Contrast:** Use `display-xl` for hero statements and name branding to create immediate impact.
- **Editorial Italics:** Use `body-italic` selectively for "vibe" quotes or philosophical statements to break the rigidity of the sans-serif layout.
- **Technical Monospace:** All timestamps, coordinates, and skills should use `label-mono` to signify engineering precision.
- **Tight Leading:** Headlines should have tight line-height to feel like a cohesive unit, while body text requires 1.5x line-height for readability.

## Layout & Spacing

The layout employs a **12-column fixed grid** on desktop, prioritizing breathable margins and vertical rhythm.

- **Generous Whitespace:** Sections are separated by large vertical gaps (`section-gap`) to allow the user to focus on one piece of content at a time.
- **The "Editorial" Column:** On desktop, use asymmetrical layouts. For example, text may span 6 columns on the left while the right 4 columns remain empty or contain small metadata.
- **Responsive Behavior:** 
  - **Desktop:** 1200px max-width, 64px margins.
  - **Tablet:** Fluid width, 40px margins.
  - **Mobile:** Single column flow, 24px margins. Typography scales down specifically for display roles.
- **Interpuncts & Dividers:** Use `·` (interpunct) for inline separation of metadata. Horizontal rules should be thin (1px) and use the `tertiary_color_hex`.

## Elevation & Depth

This system uses **Tonal Layers** and **Subtle Shadows** to create a sense of physical object-hood, reminiscent of Apple's hardware-software integration.

- **Surface Layering:** The primary page background is `#FFFFFF`. Secondary content areas or "cards" use `#F5F5F7` or `#FBFBFB` with no border, creating depth through slight color shifts.
- **Apple-Style Shadows:** When elevation is required (e.g., a hover state on a project card), use a large-radius, extremely low-opacity shadow: `0px 20px 40px rgba(0, 0, 0, 0.04)`.
- **Glassmorphism:** Navigation bars should use a `backdrop-filter: blur(20px)` with a semi-transparent white background (`rgba(255, 255, 255, 0.7)`) to maintain context while scrolling.

## Shapes

The shape language is defined by the **Squircle** (continuous curvature). 

- **Containers:** All cards and image containers must use `rounded-xl` (1.5rem) to evoke a premium hardware feel.
- **Buttons:** Small buttons or chips use `rounded-lg` (1rem).
- **Interactive States:** Avoid sharp corners entirely. Even focus states and selection indicators should follow the established roundedness of the parent element.

## Components

### Buttons & Links
- **Primary Action:** Solid black background with white text, `rounded-lg`, and 16px horizontal padding.
- **Secondary Action:** Text-only with a trailing arrow `→`. On hover, the arrow should slide 4px to the right.
- **Monospace CTA:** Text enclosed in square brackets `[ Connect → ]` using JetBrains Mono for a "hacker-premium" look.

### Cards (Selected Work)
- Use `#F5F5F7` background.
- Rounded corners at 1.5rem.
- Images should have a `mix-blend-mode` that allows them to sit naturally within the soft gray container.
- Title in `headline-lg`, subtitle in `metadata-sm`.

### Status Chips
- Small, uppercase monospace text.
- Accompanied by a `live-green` dot for active projects.
- Background should be a 10% opacity version of the text color.

### The Capybara Mascot
- Can be rendered as a small ASCII signature `( · ◡ · )` in the footer.
- High-fidelity photos of the mascot (as seen in reference) should be framed in "squircle" containers with a soft shadow to match the UI.

### Section Headers
- Prefixed with the section symbol `§` and a two-digit number (e.g., `§ 01`).
- Uses `label-mono` for the prefix and `headline-lg` for the title.