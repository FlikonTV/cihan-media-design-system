# Cihan Media Group — Brand & Design System

> Growth PR & Digital Communications Agency
> https://cihanmediacomms.com
> Tagline: "Put Insights into Actions"

## Brand Colors

| Token | Hex | CSS Variable | Usage |
|-------|-----|-------------|-------|
| Orange | `#FF8C24` | `--prime-one` | Primary accent — highlights, underlines, hover states |
| Orange Deep | `#FF733B` | `--prime-two` | Secondary accent — deeper orange for hover/emphasis |
| Brand Black | `#090F32` | `--heading` | Headings, buttons, navigation |
| Gold | `#FFCD45` | `--prime-four` | Badges, awards, rating elements |
| Blue | `#007BFF` | `--prime-five` | Links, info states, checkmarks |
| Violet | `#6A45FF` | `--prime-three` | Service icon backgrounds, decorative |
| Hot Pink | `#FF1292` | `--prime-nine` | Decorative dots, animated accents |
| Green | `#00C851` | — | Success states, decorative diamond shapes |

### Extended Palette

| Token | Hex | CSS Variable |
|-------|-----|-------------|
| Yellow-Gold | `#FFD338` | `--prime-six` |
| Bright Yellow | `#FFED4E` | `--prime-eight` |
| Gold Variant | `#FFCE4C` | `--prime-eleven` |
| Pure Yellow | `#FFE500` | `--prime-twelve` |

### Text Colors

| Token | Hex | CSS Variable | Usage |
|-------|-----|-------------|-------|
| Body Text | `#48494E` | `--text-color` | Default paragraph text |
| Headings | `#090F32` | `--heading` | All headings |
| Black | `#000000` | — | H2 headings (pure black) |

### Surface / Background Colors

| Token | Value | Usage |
|-------|-------|-------|
| White | `#FFFFFF` | Default page background |
| Mint Light | `#F5FFF5` | Hero sections, alternating section backgrounds |
| Mint | `#E8FAF3` | Partner logos section, highlight areas |

## Gradients

- **Pink-Red**: `linear-gradient(-90deg, #FF7DF2, #FF275B)` — decorative accents
- **Orange**: `linear-gradient(135deg, #FF8C24, #FF733B)` — CTA hover, warm emphasis
- **Gold**: `linear-gradient(135deg, #FFCD45, #FFE500)` — award/badge highlights

## Typography

| Element | Font | Size | Weight | Notes |
|---------|------|------|--------|-------|
| **Primary** | Gordita | — | — | Used for ALL text (headings + body) |
| **Display** | Recoleta | — | — | Available for editorial/display |
| **Accent** | Eustache | — | — | Script/handwritten accent |
| **Handwritten** | Noteworthy | — | — | Casual notes/annotations |

### Heading Scale

| Level | Size | Weight | Line-Height |
|-------|------|--------|-------------|
| H1 | 42px | 700 | 1.2 |
| H2 | 35px | 700 | 1.25 |
| H3 | 24px | 700 | 1.3 |
| H4 | 20px | 600 | 1.4 |

### Body Text

| Variant | Size | Weight | Line-Height |
|---------|------|--------|-------------|
| Default | 16px | 400 | 1.6 |
| Medium | 16px | 500 | 1.6 |
| Small | 14px | 400 | 1.5 |
| Caption | 12px | 400 | 1.4 |

### Highlight Treatment

The word "Actions" in the tagline and "3000+ clients" stats use an **orange underline highlight** — a peach/sand-colored underline bar beneath key text, achieved with a pseudo-element or background gradient.

## Component Patterns

### Buttons

- **Primary CTA**: Black (`#090F32`) background, white text, 6px radius, `0 35px` horizontal padding, 500 weight, 16px font
- **Secondary / Ghost**: Transparent bg, black text with arrow icon
- **Hover state**: Brand orange (`#FF8C24`) background or orange underline

### Cards (Service Cards)

- White background (`#FFFFFF`)
- 12px border radius
- Shadow: `0 30px 80px rgba(0, 40, 100, 0.05)` — subtle blue-tinted
- No visible border
- Service icon in a colored rounded-square (orange, teal, pink, violet backgrounds)
- Arrow link at bottom (`→`)

### Service Icon Badges

Each service has a colored icon container with distinct backgrounds:
- Orange (`#FF8C24`) — Marketing PR
- Teal/Cyan (`#00B8D4`) — B2B2C Influence
- Pink (`#FFB6C1`) — Content Marketing
- Violet (`#6A45FF`) — Brand Storytelling
- Purple — Campaigns
- Green — Social Media

### Navigation

- Transparent background (scrolls with page)
- Gordita font, dark text
- "Contact us" button: black bg, white text, 6px radius
- Dropdown arrows on About, Services, Solutions

### Section Layout

- Alternating white and mint-green (`#F5FFF5` / `#E8FAF3`) section backgrounds
- Decorative floating elements: colored dots (pink, orange, green, blue), rotated diamond shapes
- Dot-grid pattern (3x2 black dots) as decorative element

### Footer

- Dark background (black/near-black)
- Orange scroll-to-top button (circular, bottom-right)

## Spacing Scale

| Token | Value |
|-------|-------|
| xs | 4px |
| sm | 8px |
| md | 16px |
| lg | 24px |
| xl | 32px |
| 2xl | 48px |
| 3xl | 64px |
| 4xl | 80px |
| section | 100px |

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| sm | 6px | Buttons |
| md | 12px | Cards |
| lg | 16px | Large containers |
| full | 9999px | Pills, avatars, icon circles |

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| card | `0 30px 80px rgba(0, 40, 100, 0.05)` | Default card elevation |
| elevated | `0 10px 40px rgba(0, 40, 100, 0.08)` | Hover/interactive states |
| soft | `0 5px 20px rgba(0, 0, 0, 0.05)` | Subtle elevation |

## Brand Voice

- Professional, forward-thinking, technology-focused
- Emphasizes empowerment: "influence, perception and reach"
- Data-driven positioning: "cutting-edge monitoring analysis, and media intelligence tools"
- Bridges "traditional media and digital"
- 3,000+ clients globally

## Files in this repo

- `design-tokens.json` — W3C Design Tokens format (machine-readable)
- `tokens.css` — CSS custom properties (drop into any project)
- `tailwind.config.ts` — Tailwind CSS configuration
- `BRAND.md` — This file (human-readable reference)
