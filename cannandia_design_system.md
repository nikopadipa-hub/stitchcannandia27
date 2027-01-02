---
name: "CANNANDIA — Medicina Cannábica Integral"
description: "Warm, trustworthy mobile retail design system for CANNANDIA, pairing deep botanical forest green and warm gold tones with clear geometric typography and direct WhatsApp consultation."
---

## Overview

CANNANDIA ("Podemos vivir mejor") es una marca con más de 12 años de experiencia en medicina cannábica integral en Cusco, Perú, fundada por el Ing. Químico Nikolai Díaz. Su filosofía une **ciencia, naturaleza y acompañamiento humano** en tres pilares: reactivación glandular y equilibrio químico, alimentación orgánica y natural, y protocolos de limpieza orgánica. La interfaz transmite calma, rigor científico y cercanía: fotografías claras de sus 5 Espectros Personalizados (20ml) y sus 3 Cremas Naturales (50ml) sobre superficies botánicas luminosas, con acceso directo a asesoría y pedidos por WhatsApp.

The visual style blends **Minimalism** with **Tonal Layering**: generous breathing room, zero heavy borders, and pill-shaped interactive controls that invite calm, informed browsing on a phone.

## Colors

The palette pairs a deep **Botanical Sage** primary for primary actions and WhatsApp CTAs with a **Warm Amber** secondary accent for featured badges and highlights, anchored on a soft off-white sage-tinted canvas (`#F9FAF6`).

- **Primary:** Deep botanical sage (`#104330` in light mode) — communicates craft, trust, and natural alignment with WhatsApp ordering.
- **Secondary:** Warm amber (`#994703` / `#FC934F`) — used sparingly for "Nuevo" or "Destacado" product badges and active filter accents.
- **Surface tiers:** Pure white product cards (`surface-container-lowest: #FFFFFF`) sit on a soft sage-tinted background (`surface: #F9FAF6`) and muted neutral containers (`surface-container-low: #F3F4F0`).

```yaml
colors:
  accent: "#D97736"
  light:
    primary: "#104330"
    on-primary: "#FFFFFF"
    primary-container: "#2B5B46"
    on-primary-container: "#9ED1B6"
    secondary: "#994703"
    on-secondary: "#FFFFFF"
    secondary-container: "#FC934F"
    on-secondary-container: "#6D3000"
    tertiary: "#5D2D2D"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F9FAF6"
    on-background: "#191C1A"
    surface: "#F9FAF6"
    surface-dim: "#D9DAD7"
    surface-bright: "#F9FAF6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F4F0"
    surface-container: "#EDEEEB"
    surface-container-high: "#E7E9E5"
    surface-container-highest: "#E2E3DF"
    on-surface: "#191C1A"
    surface-variant: "#DCE5DD"
    on-surface-variant: "#414944"
    outline: "#717973"
    outline-variant: "#C0C9C2"
  dark:
    primary: "#9FD2B7"
    on-primary: "#013826"
    primary-container: "#2B5B46"
    on-primary-container: "#9ED1B6"
    secondary: "#FFB68C"
    on-secondary: "#532200"
    secondary-container: "#964400"
    on-secondary-container: "#FFCAAC"
    tertiary: "#FCB4B3"
    on-tertiary: "#502223"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#111412"
    on-background: "#E2E3DF"
    surface: "#111412"
    surface-dim: "#111412"
    surface-bright: "#373A38"
    surface-container-lowest: "#0C0F0D"
    surface-container-low: "#191C1A"
    surface-container: "#1D201E"
    surface-container-high: "#282B29"
    surface-container-highest: "#333533"
    on-surface: "#E2E3DF"
    surface-variant: "#414944"
    on-surface-variant: "#C0C9C2"
    outline: "#8A938D"
    outline-variant: "#414944"
```

## Typography

A modern geometric pairing built for fast mobile scanning: **Outfit** gives headlines friendly, confident structure; **Hanken Grotesk** keeps product descriptions and specs crisp at small sizes; and **Geist Mono** aligns prices and SKU codes with tabular precision.

```yaml
typography:
  display-md:
    fontFamily: "Outfit"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Outfit"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Outfit"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Outfit"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Outfit"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Hanken Grotesk"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Hanken Grotesk"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Hanken Grotesk"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Hanken Grotesk"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Hanken Grotesk"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Hanken Grotesk"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  price-md:
    fontFamily: "Geist Mono"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: -0.2px
```

## Layout & Spacing

Mobile-first **Fluid Grid** (390px target viewport) with 16px horizontal page margins and a 2-column product grid (`gap-3` / 12px gutters between cards, 16px–20px vertical rhythm between sections). Everything aligns to a strict 4px base grid. On wider viewports (`md:`, `lg:`), the catalog expands cleanly to a 3- or 4-column centered container (`max-w-5xl`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layers** rather than heavy drop shadows or harsh outlines. Product cards use `surface-container-lowest` (`#FFFFFF`) over `surface` (`#F9FAF6`), paired with subtle `shadow-sm` only on the floating WhatsApp inquiry bar so it stays clearly separated from scrolling cards beneath it.

## Shapes

**Pill & Card** shape language: generous `20px` corners on product cards and modal sheets, `16px` on inner product thumbnails, and `9999px` full-pill radii on search inputs, category filter chips, and WhatsApp action buttons.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and tactile. Filter chips and WhatsApp buttons respond immediately within 120ms, while quick-view product sheets decelerate smoothly over 240ms. Respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, direct, and informative in natural Spanish—helpful like a knowledgeable shop owner, never pushy or filled with marketing buzzwords.
- **Capitalisation:** Sentence case for all headings, category chips, product descriptions, and buttons (`Pedir por WhatsApp`, `Ver detalles`).
- **Terminology:** Use "Catálogo", "Productos", "Consultar" and "Pedir por WhatsApp". Avoid generic e-commerce jargon like "Añadir al carrito" when the action goes to WhatsApp.
- **Numbers & Prices:** Display prices in MXN/USD format with `$` and `tabular-nums` (e.g., `$480`, `$1,250`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
