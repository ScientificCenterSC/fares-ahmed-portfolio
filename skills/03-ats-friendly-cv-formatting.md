---
name: ats-friendly-cv-formatting
description: Semantic HTML-to-PDF structure ensuring 100% selectable text, clean reading order, and ATS parser compatibility.
---

# 03 — ATS-Friendly CV Formatting

## Structural Rules
1. **True Vector Text Layer:** Export HTML directly via headless Chrome (`--print-to-pdf`) rather than canvas-to-image PDF wrappers so every word remains selectable and searchable (`pdftotext` verifiable).
2. **Standard Section Headings:** Use universally recognized headings (`Professional Summary`, `Technical Skills`, `Professional Experience`, `Education`, `Languages`).
3. **DOM Reading Order:** Keep `<header>` first, followed by `<aside>` and main column `<section>` blocks using semantic `<h1>`, `<h2>`, `<h3>`, `<p>`, and `<ul>/<li>`.
4. **Keyword Grouping:** Group skills under explicit discipline subheadings (*Video Editing*, *Motion Graphics*, *Graphic Design*, *Creative Production*) using natural comma-separated terms rather than icon-only badges.
