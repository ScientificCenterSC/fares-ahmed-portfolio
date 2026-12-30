---
name: video-integration
description: Direct in-page playback architecture for Google Drive-hosted creative video portfolios.
---

# 07 — Video Integration (Google Drive Cloud Playback)

## Direct In-Site Playback Pattern
1. **Permission Verification:** Confirm parent folder and video assets carry `anyoneWithLink` (`reader`) permissions before embedding.
2. **Embed Endpoint:** Use `https://drive.google.com/file/d/<FILE_ID>/preview` inside a responsive `<iframe>` with `allow="autoplay; encrypted-media; fullscreen"` and `allowfullscreen`.
3. **Dual Playback Modes:**
   - **Inline Showreel Stage:** Replaces poster overlay with live player on click.
   - **Cinema Video Modal:** Displays responsive player beside bilingual project metadata, client name, creative contribution, and a direct `Open in Google Drive` fallback button.
4. **Clean Teardown:** Clear `iframe` container immediately upon modal close (`Esc`, backdrop click, or close button) so audio never continues in the background.
