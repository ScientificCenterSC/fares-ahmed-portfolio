---
name: github-management
description: Clean repository organization, credential hygiene, asset structure, and automated CI/CD workflows.
---

# 13 — GitHub Repository Management

## Repository Hygiene
- **Structured Directory Layout:** Separate `assets/` (`css`, `js`, `images`, `cv`), `cv-source/` (editable HTML CVs), `skills/` (14 reusable guides), `docs/` (project analysis & test reports), and root `CV_Arabic.pdf` / `CV_English.pdf`.
- **Security & Secret Protection:** Never commit `.env` files, OAuth tokens, API keys, or temporary scratch downloads; enforce `.gitignore` rules before staging commits.
- **Comprehensive Documentation:** Ship a bilingual-aware `README.md` covering architecture, local preview instructions, CV regeneration commands, screenshots, and live deployment links.
