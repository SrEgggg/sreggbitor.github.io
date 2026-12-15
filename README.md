# Egmhar Jay C. Bitor — Developer Portfolio

Personal portfolio website showcasing software projects, competition recognition, education, and verified technical certificates.

**Live site:** <https://sregggg.github.io/sreggbitor.github.io/>

## Sections & Features

- **Hero & Résumé Access** — Overview, internship availability indicator, and direct PDF résumé download (`assets/Egmhar-Bitor-Resume.pdf`).
- **Selected Projects** — Interactive horizontal carousel with keyboard/arrow navigation and a "View all projects" grid toggle (`MoneyFlow`, `UNODUS`, `MelodyToTab`, `Manananggal: Before Sunrise`).
- **About & Skills** — Background summary across web, mobile, game development, and hardware/systems.
- **Education** — Academic timeline from primary school through Bachelor of Science in Computer Engineering.
- **Certificates** — Featured showcase of 4 core credentials with an expandable "See all certificates (11)" toggle, PDF previews, and Coursera/Sololearn verification details.
- **Beyond the Code & Contact** — YouTube creator overview, one-click email copy, and social links.
- **Responsive & Accessible** — Light/dark theme toggle persisted in `localStorage`, mobile drawer menu, semantic HTML5 landmarks, and `prefers-reduced-motion` support.

## Tech Stack

- **Markup & Styles:** Semantic HTML5, CSS3 custom properties, responsive CSS Grid & Flexbox
- **Scripting:** Vanilla JavaScript (`IntersectionObserver`, Clipboard API, accessible ARIA controls)
- **Deployment:** GitHub Pages via GitHub Actions (`.github/workflows/static.yml`)

## Project Structure

```text
├── .github/workflows/static.yml   # GitHub Pages deployment workflow
├── assets/                        # Résumé PDF, project screenshots, certificate PDFs & thumbnails
├── index.html                     # Main portfolio page
├── style.css                      # Theme variables, layout, components, and responsive rules
├── theme.js                       # Early theme initializer (prevents light/dark flash)
├── script.js                      # Navigation, theme toggle, project gallery, certificates toggle
├── EggProfile.png                 # Hero portrait
└── pic1favicon.jpg                # Site favicon
```
