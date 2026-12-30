# End-to-End Testing & Quality Assurance Report

**Project:** Fares Ahmed Khalf Allah — Bilingual Creative Portfolio & One-Page CVs  
**Repository:** `https://github.com/ScientificCenterSC/fares-ahmed-portfolio`  
**Live Deployment:** `https://scientificcentersc.github.io/fares-ahmed-portfolio/`  
**Date:** December 30, 2026

---

## 1. One-Page A4 CV Verification (`CV_Arabic.pdf` & `CV_English.pdf`)

| Check | `CV_Arabic.pdf` | `CV_English.pdf` | Status |
|---|---|---|---|
| Exact Page Count (`pdfinfo`) | `1 Page` (`594.96 × 841.92 pts` A4) | `1 Page` (`594.96 × 841.92 pts` A4) | PASS |
| Visual Layout Style | CV Flow Basic Two-Column (RTL) + Full-Width Top Header | CV Flow Basic Two-Column (LTR) + Full-Width Top Header | PASS |
| Text Selectability & ATS Layer (`pdftotext`) | 100% selectable vector Arabic & Latin spans | 100% selectable vector English text | PASS |
| Zero Clipping / Overflow (`pdftoppm` visual audit) | All 10 sections visible with clean bottom margin | All 10 sections visible with clean bottom margin | PASS |
| Factual Integrity | Zero fabricated titles, percentages, or unverified certificates | Identical verified content across both versions | PASS |
| Editable Source Files Included | `cv-source/CV_Arabic.html` & `assets/cv/CV_Arabic.html` | `cv-source/CV_English.html` & `assets/cv/CV_English.html` | PASS |

---

## 2. Bilingual HTML Portfolio Verification

| Test Case | Expected Behavior | Verified Result | Status |
|---|---|---|---|
| Default Language & Direction | Boots into Arabic (`lang="ar" dir="rtl"`) by default | Verified `html[lang="ar"][dir="rtl"]` on first visit | PASS |
| Language Switcher & Persistence | Toggles to English (`lang="en" dir="ltr"`), translates all UI/cards, persists in `localStorage` | All static copy, filter chips, project cards, modal labels, and meta tags switch cleanly | PASS |
| Studio Profile Photo | Original facial features & proportions untouched; clean dark cinematic studio background | Dual-model segmentation + color-isolated edge cleanup verified visually | PASS |
| CV Downloads | Direct download buttons for `CV_Arabic.pdf` and `CV_English.pdf` in Hero, About, and Contact | Valid PDF responses served from `assets/cv/CV_Arabic.pdf` & `assets/cv/CV_English.pdf` | PASS |
| Video Playback (Showreel & Modal) | Direct in-page playback for all 35 Google Drive videos (`anyoneWithLink` verified) | On-demand `preview` iframe injection + loading indicator + Drive fallback link + clean `Esc` close | PASS |
| Video Gallery Filters & Search | Filters across Video Editing, Motion Graphics, Graphic Design, Advertisements, Social Media, Promotional + live search | Accurate project counts (`35` total) and instant filtering across AR/EN queries | PASS |
| Responsive Layouts | Clean adaptation across Desktop (`1440px`), Tablet (`768px`), and Mobile (`375px`) | Collapsible mobile nav drawer, stacked full-width mobile buttons, fluid cards, zero horizontal scroll | PASS |
| Direct Contact & WhatsApp | Phone `01012804326` and WhatsApp `https://wa.me/201012804326` | Verified clickable `tel:+201012804326`, `https://wa.me/201012804326`, and `mailto:fares.ahmed.khalf@gmail.com` | PASS |
| Security & Credentials | No tokens, secrets, or `.env` leaks in codebase or git history | Audited working tree and `.gitignore`; zero secrets present | PASS |
