---
name: deployment-and-testing
description: Multi-platform static hosting configuration (GitHub Pages, Vercel, Netlify) and end-to-end live verification.
---

# 14 — Deployment & End-to-End Testing

## Deployment Readiness
- **GitHub Pages (`.github/workflows/deploy.yml`):** Automated Actions workflow publishing static HTML/CSS/JS and PDF assets directly to live HTTPS hosting on push to `main`.
- **Vercel & Netlify Compatibility:** Include `vercel.json` and `netlify.toml` with proper PDF cache headers for zero-config imports.

## Mandatory Pre-Release Verification Matrix
1. **CV Downloads:** Both `CV_Arabic.pdf` and `CV_English.pdf` return HTTP `200`, exact 1 A4 page each, selectable text, zero clipping.
2. **Bilingual RTL/LTR Switch:** Default loads Arabic (`dir="rtl"`), switcher toggles English (`dir="ltr"`) and persists across reloads.
3. **Video Playback & Filters:** Showreel tabs, category filter counts, search query filtering, and modal Drive video player work cleanly.
4. **Responsive & Contact Flows:** Mobile drawer, `375px` mobile layout, and `https://wa.me/201012804326` WhatsApp CTA verified without console errors.
