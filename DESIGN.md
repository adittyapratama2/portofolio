---
name: Adittya Pratama Portfolio
description: A semi-formal, type-led, light-only portfolio for institutional decision makers.
colors:
  paper: "#f5f1e8"
  card: "#fbf9f4"
  ink: "#16140f"
  mute: "#5c574c"
  line: "#d6cfbe"
  wash: "#ebe5d5"
  accent: "#1d3fd1"
  accent-hover: "#1631a8"
typography:
  display:
    fontFamily: Schibsted Grotesk
    fontSize: clamp(2.5rem, 7vw, 6rem)
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: -0.045em
  headline:
    fontFamily: Schibsted Grotesk
    fontSize: 1.875rem to 3rem
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: -0.035em
  body:
    fontFamily: Schibsted Grotesk
    fontSize: 1.125rem
    fontWeight: 400
rounded:
  sm: 4px
---

# Design System: Adittya Pratama Portfolio

## Overview

A semi-formal studio page for people who judge a vendor in under a minute: campus, company and government decision makers first, peers second. One heavy grotesque does the talking on a warm paper ground. Structure is drawn with rules (one 2px ink rule opens each major block, 1px hairlines divide rows). The proof is the visual hero: large plain numerals taken from the resume, because there are no public screenshots of the internal systems and none may be invented.

Direction was set from reference research in `.impeccable/reference/` (TASTE.md, CONTRACT-DRAFT.md). Structure and restraint come from Manna, Halaska, Nobel Prize, Linear, Stripe and Plausible. No layout, copy or asset is copied.

## Colors

- **Paper** `#f5f1e8`: page ground. **Card** `#fbf9f4`: raised surface, used rarely. **Wash** `#ebe5d5`: quiet tiles on /profile.
- **Ink** `#16140f`: text, rules, logo. **Mute** `#5c574c`: secondary text (passes AA on Paper). **Line** `#d6cfbe`: hairlines.
- **Accent** `#1d3fd1` (hover `#1631a8`): the only saturated color. It marks actions: primary buttons and the keyboard focus ring. Nothing decorative uses it.

Rule: one accent hue, actions only. No gradients, no glow, no dark panels.

## Typography

One family, Schibsted Grotesk (variable, via next/font, `--font-grotesk`). Weight 800 with tight negative tracking for display and headlines, 400 for prose, 500 to 600 for small labels. Hierarchy comes from size and weight. No serif, no monospace voice, no letterspaced caps.

## Layout

Container `max-w-6xl`, left-aligned text, two-column splits (`1fr 1.4fr`) from lg for heading and content. Sections sit 96px apart (128px from sm). Home order: headline with actions, proof numerals and stack line, about, hard-problems rows, contact. Touch targets stay at 44px minimum.

## Shapes and Depth

Mostly square. One radius value, 4px (`rounded-sm`), for buttons, chips and cards. No shadows, no blur; the header is solid Paper with a bottom hairline.

## Components

- **Button:** Accent fill, white 14 to 16px weight 600 text, 4px radius, hover darkens, press scales to 0.98.
- **Text link:** underlined, 2px decoration at 30% Ink, turns solid on hover.
- **Rule blocks:** 2px Ink top rule, then content. Rows use `draw-rules` hairlines that draw in on scroll.
- **Motion:** hero lines rise in sequence; scroll-driven rules and diagrams stay behind `@supports (animation-timeline: view())` and stop under `prefers-reduced-motion`.

## Do's and Don'ts

Do: keep one accent hue for actions, draw structure with rules, let numbers and headlines carry the page, keep the phone number off the site (only exception: the WhatsApp button on `/id/usaha`, which uses the normal Accent button).

Don't: use Inter, Roboto or Instrument Sans as the headline face; add gradients, glow, glassmorphism or dark panels; center the hero with a pill badge; use three equal icon cards or emoji icons; mix radii; add a display serif, saturated color blocks, placeholder logo walls, fake metrics, testimonials or stock photos.
