# Fares Ahmed Khalf Allah — Bilingual Creative Portfolio & One-Page CVs

**Live Portfolio:** [https://scientificcentersc.github.io/fares-ahmed-portfolio/](https://scientificcentersc.github.io/fares-ahmed-portfolio/)  
**Candidate:** Fares Ahmed Khalf Allah (`فارس أحمد خلف الله`)  
**Specialization:** Video Editor | Photographer | Graphic Designer (`مونتير فيديو | مصور | مصمم جرافيك`)  
**Location:** Beni Suef, Egypt

---

## Overview

A complete, pure **HTML5 / CSS3 / Vanilla JavaScript** bilingual creative portfolio and one-page **CV Flow Basic** resume suite built for **Fares Ahmed Khalf Allah**.

### Key Highlights
- **One-Page A4 CVs (CV Flow Basic Two-Column Style):**
  - [`CV_Arabic.pdf`](./CV_Arabic.pdf) — Native Arabic RTL layout, `Cairo` typography, selectable vector text, exact 1 A4 page.
  - [`CV_English.pdf`](./CV_English.pdf) — International English LTR layout, `Inter` typography, ATS-friendly semantic structure, exact 1 A4 page.
  - Editable HTML/CSS source files included in [`cv-source/`](./cv-source/).
- **Bilingual Animated HTML Portfolio ([`index.html`](./index.html)):**
  - **Arabic (`RTL`) default** with instant **English (`LTR`)** language switcher and `localStorage` persistence.
  - **35 Verified Google Drive Video & Photography Productions** with extracted local poster thumbnails (`assets/images/thumbs/`), category filters (*Video Editing, Photography & Filming, Graphic Design, Advertisements, Social Media Content, Promotional Videos*), live search, and direct **in-page HD video playback** (`showreel` + `cinema modal`).
  - **Studio Profile Portrait (`assets/images/profile-studio.jpg`):** Original facial features and proportions 100% preserved and composited onto a dark editorial cinema studio backdrop.
  - **14 Reusable Development & Career Skill Guides** in [`skills/`](./skills/).

---

## Screenshots

### Bilingual HTML Portfolio (Arabic RTL Default)
![Portfolio Hero Preview](./docs/screenshots/portfolio-hero-rtl.png)

### One-Page A4 CVs — CV Flow Basic Format
| Arabic CV (`CV_Arabic.pdf`) | English CV (`CV_English.pdf`) |
|---|---|
| ![Arabic CV](./docs/screenshots/cv-arabic.png) | ![English CV](./docs/screenshots/cv-english.png) |

---

## Project Structure

```text
fares-ahmed-portfolio/
├── index.html                           # Main Bilingual HTML Portfolio (Arabic RTL / English LTR)
├── CV_Arabic.pdf                        # Print-ready 1-Page A4 Arabic CV
├── CV_English.pdf                       # Print-ready 1-Page A4 English CV
├── cv-source/
│   ├── CV_Arabic.html                   # Editable HTML/CSS source for Arabic CV
│   └── CV_English.html                  # Editable HTML/CSS source for English CV
├── assets/
│   ├── css/styles.css                   # Editorial Cinema Design System (RTL/LTR logical CSS)
│   ├── js/projects-data.js              # Bilingual catalog of 35 verified Google Drive videos
│   ├── js/main.js                       # Language switcher, filters, search, on-demand video player
│   ├── images/profile-studio.jpg        # Cinematic studio portrait (original identity preserved)
│   ├── images/thumbs/                   # 35 optimized JPEG poster thumbnails
│   └── cv/                              # Downloadable CV PDFs & HTML sources served by web app
├── skills/                              # 14 Reusable Career, Design, Video, RTL & Deployment Skills
├── docs/
│   ├── GOOGLE_DRIVE_PROJECT_ANALYSIS.md # Analysis & categorization of all 35 Drive productions
│   ├── TESTING_REPORT.md                # End-to-end verification report
│   └── screenshots/                     # Portfolio & CV visual previews
├── .github/workflows/deploy.yml         # Automated GitHub Pages deployment
├── vercel.json                          # Zero-config Vercel deployment configuration
└── netlify.toml                         # Zero-config Netlify deployment configuration
```

---

## Installation & Running Locally

Because this project is built with clean, zero-dependency **HTML, CSS, and Vanilla JS**, no build step is required:

```bash
# 1. Clone the repository
git clone https://github.com/ScientificCenterSC/fares-ahmed-portfolio.git
cd fares-ahmed-portfolio

# 2. Start any static HTTP server (Python, Node, or VS Code Live Server)
python3 -m http.server 8080
```

Then visit `http://localhost:8080` in your browser.

### Regenerating CV PDFs from Editable HTML Sources

```bash
google-chrome --headless --no-sandbox --disable-gpu --virtual-time-budget=6000 \
  --no-pdf-header-footer --print-to-pdf=CV_English.pdf file://$(pwd)/cv-source/CV_English.html

google-chrome --headless --no-sandbox --disable-gpu --virtual-time-budget=6000 \
  --no-pdf-header-footer --print-to-pdf=CV_Arabic.pdf file://$(pwd)/cv-source/CV_Arabic.html
```

---

## Deployment Options

- **GitHub Pages (Active):** Automatically deployed via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) on every push to `main` → `https://scientificcentersc.github.io/fares-ahmed-portfolio/`
- **Vercel:** Import `ScientificCenterSC/fares-ahmed-portfolio` in Vercel (`vercel.json` pre-configured).
- **Netlify:** Import repository or drag-and-drop the folder into Netlify Drop (`netlify.toml` pre-configured).

---

## Security & Privacy
- Zero API keys, OAuth tokens, or private credentials are stored in source files or Git history.
- Only verified public contact channels (`+20 101 280 4326`, WhatsApp `https://wa.me/201012804326`, `fares.ahmed.khalf@gmail.com`, LinkedIn, and public `anyoneWithLink` Google Drive portfolio videos) are referenced.
