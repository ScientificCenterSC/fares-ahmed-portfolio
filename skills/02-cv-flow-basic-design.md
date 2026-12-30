---
name: cv-flow-basic-design
description: Exact one-page A4 two-column CV Flow Basic layout specification with full-width top header.
---

# 02 — CV Flow Basic Design System

## Page & Grid Geometry
- **Paper Size:** Strict A4 (`210mm × 297mm`), `@page { size: A4 portrait; margin: 0; }`.
- **Container Lock:** `.cv-page { width: 210mm; height: 297mm; max-height: 297mm; overflow: hidden; display: flex; flex-direction: column; }`.
- **Full-Width Top Header:** Candidate full name as primary `<h1>` (`19.5pt–21pt`, bold), professional role subtitle directly below (`8.9pt–9.8pt`), and horizontal contact bar underneath.
- **Two-Column Body (`74mm / 136mm`):**
  - **Side Column (`#F8FAFC` subtle neutral tint):** Professional Summary, Technical Skills, Software & Tools, Soft Skills, Languages.
  - **Main Column (`#FFFFFF`):** Professional Experience, Education, Extracurricular Activities, Professional Training & Courses, Selected Projects.

## Visual Hierarchy Rules
- Neutral slate palette (`#0F172A` headings, `#334155` body, `#CBD5E1` hairlines).
- No decorative progress bars, pie charts, or fake percentage meters.
- Always render PDFs via headless Chromium and inspect rasterized PNG pages (`pdftoppm`) to guarantee zero bottom clipping.
