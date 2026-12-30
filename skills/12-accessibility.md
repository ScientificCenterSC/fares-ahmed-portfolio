---
name: accessibility
description: WCAG-compliant contrast, keyboard navigation, ARIA dialog semantics, and screen-reader friendliness.
---

# 12 — Web Accessibility (a11y)

## Accessibility Standards
- **High Contrast Palette:** Maintain WCAG AA/AAA contrast ratios with `#F6F5F0` primary text and `#E5A23C` amber accents against `#0B0D10` / `#13161C` dark surfaces.
- **Keyboard-Operable Gallery & Modal:** Every project card carries `tabindex="0"`, `role="button"`, descriptive `aria-label`, and `Enter`/`Space` key handlers; the video modal supports `Escape` key dismissal.
- **Semantic Landmarks & ARIA:** Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`, plus `role="dialog" aria-modal="true"` on the video viewer and `aria-expanded` on the mobile menu button.
- **Descriptive Alt Text:** Provide meaningful `alt` attributes for the studio portrait and all 35 project poster thumbnails.
