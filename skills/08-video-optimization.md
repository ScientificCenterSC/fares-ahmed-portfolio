---
name: video-optimization
description: Zero-bloat video gallery performance using local poster thumbnails, lazy loading, and on-demand iframe injection.
---

# 08 — Video Optimization & Performance

## Performance Architecture
- **Never Preload 35 Video Iframes:** Inject `<iframe>` players **strictly on user click** (on-demand playback). Initial page load transfers zero video stream bytes.
- **Optimized Local Poster Thumbnails:** Extract and compress real project poster frames (`JPEG`, quality `86`, `optimize=True`) into `assets/images/thumbs/*.jpg`.
- **Native Lazy Decoding:** Add `loading="lazy" decoding="async"` to gallery thumbnail images and paginate initial gallery DOM render to 12 items with a 1-click *Show All 35 Projects* toggle.
- **Loading & Fallback States:** Display an animated spinner until the player iframe emits `load`, paired with an external Drive view link for resilient playback on restricted networks.
