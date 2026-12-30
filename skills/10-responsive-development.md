---
name: responsive-development
description: Fluid mobile-first and desktop-cinema responsive layouts from 360px phones to widescreen displays.
---

# 10 — Responsive Development

## Breakpoint Strategy
- **Desktop (`> 1024px`):** Asymmetric two-column Hero (`1.18fr / 0.82fr`), split Showreel stage + selector sidebar, 3-column Featured grid, and split Cinema Video Modal.
- **Tablet (`<= 1024px`):** Single-column stacked Hero with centered studio portrait (`max-width: 360px`), 2-column Featured grid, and collapsible mobile navigation drawer.
- **Mobile (`<= 640px`):** Full-width touch-friendly CTA & CV download buttons (`min-height: 44px`), single-column project cards, fluid search input, and compact modal player (`min-height: 300px`).
- **Fluid Spacing & Type:** Use `clamp()` for typography, container padding, and section rhythm to prevent horizontal overflow at any viewport width.
