---
name: arabic-rtl-english-ltr
description: Bilingual Arabic-first RTL and English LTR engineering with CSS logical properties and bidirectional isolation.
---

# 09 — Arabic RTL & English LTR Bilingual Engineering

## Implementation Standards
1. **Arabic Default (`lang="ar" dir="rtl"`):** Boot into Arabic RTL by default while persisting user language switches in `localStorage`.
2. **CSS Logical Properties:** Use `margin-inline`, `padding-inline`, `inset-inline-start`, `inset-inline-end`, and `border-inline-start` so layouts, timelines, search icons, and drawers mirror automatically between RTL and LTR.
3. **Bidirectional Isolation (`.ltr-num`):** Wrap phone numbers (`+20 101 280 4326`), resolutions (`1080×1920`), emails, URLs, and inline Latin brand names inside `direction: ltr; unicode-bidi: isolate;` spans so punctuation and parentheses never scramble in Arabic prose.
4. **Tailored Typography:** Pair `Cairo` for Arabic RTL with `Plus Jakarta Sans` for English LTR and `JetBrains Mono` for timecodes.
