# Mangesh Parate — Developer Portfolio

Personal portfolio web application for **Mangesh Parate**, a Machine Learning & Python Developer (B.Tech IT 2027) focused on leakage-aware machine learning, deterministic NL-to-SQL authorization, and FastAPI/PostgreSQL backend systems.

Built as a responsive single-page React application with a Three.js orthographic 3D hero backdrop, dark/light theme and accent-color switching, custom glassmorphic cards, an in-app printable resume modal, and a filterable project catalog synced with the GitHub REST API.

---

## Table of Contents

- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Architecture Overview](#architecture-overview)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Content & Project Catalog Management](#content--project-catalog-management)
- [Configuration & External APIs](#configuration--external-apis)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [Author & Contact](#author--contact)

---

## Key Features

- **3D Orthographic Hero (`HeroCanvas` & `Hero`)**
  - Interactive Three.js wireframe cube grid and starfield rendered via `THREE.OrthographicCamera` with pointer-driven wave elevation and `prefers-reduced-motion` support.
  - Multilingual typewriter greeting (`Hello`, `Namaste`, `Bonjour`, `Hola`, `Guten tag`, `Konnichiwa`, `Olá`), scroll-driven depth transition (`--hero-p`), and a live-build switcher for **Intelligent ML Studio** and **Lekhan**.
- **Adaptive Theme & Accent System (`ThemeContext` & `Navbar`)**
  - Sticky 3-column glassmorphic navigation bar with a coin-flip logo, sliding active-section pill indicator, and mobile drawer (`<=900px`).
  - Dark and light themes plus 7 accent presets (`Gold`, `Violet`, `Cyan`, `Emerald`, `Orange`, `Rose`, `Red`) persisted via `localStorage` (`mp_theme`, `mp_accent`).
- **About & Interactive Context Popovers (`About`)**
  - 3D pointer-tilt glass card featuring a transparent portrait cutout (`src/assets/mangesh-portrait.png`) and clickable keyword popovers summarizing core systems.
- **Experience Carousel (`Experience`)**
  - Horizontal drag-to-scroll and arrow/dot-controlled carousel detailing verified roles at **Self-Employed (Lekhan)** and **CodTech IT Solutions**.
- **Featured Projects & Scalable GitHub Catalog (`Projects`)**
  - **Featured Carousel**: Showcases **Intelligent ML Studio**, **Credit Risk Assessment using SHAP**, **Intelligent SQL Assistant**, and **Lekhan: Legal Drafting Platform** with `3:4` (`1200×1600`) WebP artwork panels, circular `clip-path` detail overlays (`+`), live links, and repository links.
  - **All Repositories & Builds**: Combines structured local metadata (`src/data/projectsCatalog.json`, 12 entries) with live updates from the GitHub REST API, supporting keyword search, category/language pills (`All`, `Live Apps`, and detected languages), `Show All` / `Show Fewer` pagination, and an `EXCLUDED_REPOS` filter.
- **Skills, Credentials & Education (`SkillsAndEducation`)**
  - Categorized skill pills (`ML / Data`, `NLP / LLM`, `Backend / UI`, `Tools`) with hover context tooltips, verified highlight cards, and expandable Education & Certification cards (**Priyadarshini College of Engineering, Nagpur** and **Oracle Cloud Infrastructure 2025 Certified Data Science Professional**).
- **Contact, Printable Resume & Pointer Utilities**
  - Direct contact card, tilted sticky-note contact form (`mailto:` draft dispatch), clipboard email copy toast, floating `Say Hi` quick-contact widget, scroll-to-top button, desktop `LiquidCursor`, and a `/resume` history-synced HTML resume modal with `window.print()` PDF export.

---

## Technology Stack

| Layer | Technology | Version |
|---|---|---|
| UI Framework | React & React DOM | `^18.3.1` |
| Build Tool | Vite (`@vitejs/plugin-react`) | `^6.0.11` (`^4.3.4`) |
| 3D Graphics | Three.js | `^0.170.0` |
| Icons | Lucide React | `^0.475.0` |
| Styling | Custom CSS3 (CSS Variables, Flexbox/Grid, Media Queries) | — |
| Typography | Google Fonts (`Plus Jakarta Sans`, `Space Grotesk`, `Sacramento`) | — |
| Live Data | GitHub REST API (`api.github.com`) | v3 |

---

## Architecture Overview

```mermaid
flowchart TD
    Main["src/main.jsx"] --> App["src/App.jsx (ThemeProvider + PortfolioShell)"]
    App --> Canvas["HeroCanvas.jsx (Three.js WebGL)"]
    App --> Nav["Navbar.jsx"]
    App --> Sections["Sections: Hero, About, Experience, Projects, SkillsAndEducation, Contact, Footer"]
    App --> Utilities["ResumeModal (/resume), ContactWidget, ScrollToTop, LiquidCursor"]
    Data["src/data/portfolioData.js"] --> Sections
    Data --> Utilities
    Catalog["src/data/projectsCatalog.json (12 seeded projects)"] --> Projects["Projects.jsx"]
    GitHub["GitHub REST API (/users/Mangesh19-parate/repos)"] -->|Live merge + EXCLUDED_REPOS filter| Projects
```

---

## Project Structure

```text
Mangesh_Portfolio/
├── index.html                        # Entry HTML, metadata, Google Fonts
├── package.json                      # Dependencies and npm scripts
├── vite.config.js                    # Vite + React plugin configuration
├── public/
│   └── favicon.svg                   # MP monogram SVG favicon
└── src/
    ├── main.jsx                      # React root mount
    ├── App.jsx                       # App shell, /resume history state, layout composition
    ├── context/
    │   └── ThemeContext.jsx          # Dark/light theme & accent color state (localStorage)
    ├── data/
    │   ├── portfolioData.js          # Profile, hero, about, experience, featured projects, skills, education
    │   └── projectsCatalog.json      # Structured project catalog (12 entries)
    ├── assets/
    │   ├── mangesh-portrait.png      # Transparent portrait cutout (800x800 RGBA)
    │   └── projects/
    │       ├── ml-studio.webp        # 3:4 artwork (1200x1600) for Intelligent ML Studio
    │       ├── credit-risk-shap.webp # 3:4 artwork (1200x1600) for Credit Risk Assessment using SHAP
    │       ├── sql-assistant.webp    # 3:4 artwork (1200x1600) for Intelligent SQL Assistant
    │       └── lekhan.webp           # 3:4 artwork (1200x1600) for Lekhan
    ├── styles/
    │   └── main.css                  # Design tokens, dark/light themes, layout, responsive breakpoints
    └── components/
        ├── Navbar.jsx                # Sticky glass navbar, coin-flip logo, theme/accent controls, mobile drawer
        ├── HeroCanvas.jsx            # Three.js orthographic wireframe cube grid & starfield
        ├── Hero.jsx                  # Typing greeting, bio, CTAs, live build switcher
        ├── About.jsx                 # 3D tilt glass card, portrait, interactive keyword popovers
        ├── Experience.jsx            # Drag/arrow experience carousel
        ├── Projects.jsx              # Featured 4-card carousel + searchable GitHub-synced catalog
        ├── SkillsAndEducation.jsx    # Skill pills with tooltips, highlights, expandable education cards
        ├── Contact.jsx               # Direct contact cards, sticky-note form, CTA bar with copy toast
        ├── Footer.jsx                # Footer attribution & location
        ├── ResumeModal.jsx           # Printable HTML resume overlay (/resume)
        ├── ContactWidget.jsx         # Floating quick-contact panel
        ├── ScrollToTop.jsx           # Floating scroll-to-top button
        └── LiquidCursor.jsx          # Desktop glass refraction pointer (>900px, fine pointer)
```

---

## Getting Started

### Prerequisites

- **Node.js** (tested with Node `v24.18.0`; any modern LTS supporting Vite 6 is suitable)
- **npm** (`npm.cmd` on Windows PowerShell if script execution policy restricts `npm.ps1`)

### Installation

```bash
git clone https://github.com/Mangesh19-parate/Mangesh_Portfolio.git
cd Mangesh_Portfolio
npm install
```

### Running Locally

```bash
# Start development server with HMR
npm run dev

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Content & Project Catalog Management

- **Personal Info, Experience, Skills & Education**: Edit [`src/data/portfolioData.js`](https://github.com/Mangesh19-parate/Mangesh_Portfolio/blob/main/src/data/portfolioData.js).
- **Adding Projects to the Grid**: Append entries to [`src/data/projectsCatalog.json`](https://github.com/Mangesh19-parate/Mangesh_Portfolio/blob/main/src/data/projectsCatalog.json) using this schema—no component changes required:

```json
{
  "id": "unique-slug",
  "title": "Project Title",
  "repoName": "GitHub-Repo-Name",
  "description": "Concise summary shown on the project card.",
  "language": "Python",
  "topics": ["fastapi", "ml"],
  "stars": 0,
  "updatedAt": "2026-12-17",
  "githubUrl": "https://github.com/Mangesh19-parate/GitHub-Repo-Name",
  "liveUrl": "https://example.com"
}
```

- **Excluding Repositories from Auto-Sync**: Update `EXCLUDED_REPOS` in [`src/components/Projects.jsx`](https://github.com/Mangesh19-parate/Mangesh_Portfolio/blob/main/src/components/Projects.jsx). Currently excluded: `mangesh19-parate`, `mangesh_portfolio`, `ai_engineering`, and `portfolio-website-demo`.

---

## Configuration & External APIs

- **Environment Variables**: None required. No API keys, tokens, or `.env` files are used.
- **GitHub API Sync**: `Projects.jsx` requests `https://api.github.com/users/Mangesh19-parate/repos?sort=updated&per_page=100` on mount and when clicking **Sync GitHub**. If the request fails or hits unauthenticated rate limits, the UI falls back to `src/data/projectsCatalog.json` without breaking rendering.
- **SPA Routing Note**: Opening or refreshing `/resume` directly on static hosting requires a single-page-app rewrite rule back to `index.html` (or opening the resume modal from `/`).

---

## Known Limitations

- **Contact Form Delivery**: Both the sticky-note form (`Contact.jsx`) and floating widget (`ContactWidget.jsx`) open a pre-populated `mailto:` draft in the visitor's default email client rather than submitting silently through a backend service.
- **Unauthenticated GitHub Rate Limit**: The public GitHub REST API allows up to 60 requests/hour per client IP; exceeding that falls back to the local `projectsCatalog.json` snapshot.
- **Bundle Size**: `vite build` bundles Three.js into the main JavaScript chunk (`~684 kB` minified / `~185 kB` gzipped), which triggers Vite's default 500 kB chunk-size advisory during build.
- **License**: No `LICENSE` file is currently included in the repository.

---

## Future Improvements *(Proposed)*

- Code-split `HeroCanvas` (`React.lazy` / dynamic import) to reduce the initial JavaScript bundle below Vite's 500 kB chunk threshold.
- Add a serverless contact endpoint or EmailJS integration for direct in-page form submission alongside the `mailto:` fallback.
- Add a static downloadable PDF copy of the resume alongside the printable HTML modal.
- Add a `vercel.json` / `_redirects` SPA fallback rule for direct `/resume` URL loads on static hosts.

---

## Author & Contact

**Mangesh Parate**
- Email: `paratemangesh19@gmail.com`
- Phone: `+91 7387785840`
- Location: Nagpur, Maharashtra, India
- GitHub: [github.com/Mangesh19-parate](https://github.com/Mangesh19-parate)
- LinkedIn: [linkedin.com/in/mangesh-parate-43310827b](https://www.linkedin.com/in/mangesh-parate-43310827b/)

