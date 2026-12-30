---
name: motion-design
description: Purposeful web motion choreography, easing curves, and reduced-motion accessibility.
---

# 06 — Motion Design for Web Portfolios

## Choreography Guidelines
- **Cinema Easing Curve:** Use `--ease-cinema: cubic-bezier(0.22, 1, 0.36, 1)` for smooth deceleration reminiscent of film camera dollies.
- **Fast Non-Blocking Preloader:** Keep any studio timecode intro under `550ms` with a deterministic timeout failsafe so content is never gated if scripts or networks stall.
- **GPU-Accelerated Properties Only:** Animate `transform` (`translateY`, `scale`) and `opacity` exclusively—never animate `top`, `height`, or layout-thrashing properties.
- **Respect User Preferences:** Honor `@media (prefers-reduced-motion: reduce)` by disabling transforms and revealing all scroll elements immediately.
