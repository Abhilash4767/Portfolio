# Abhilash P A — Portfolio

Personal portfolio of **Abhilash P A**, a Computer Science & Design student at BGS College of Engineering and Technology (VTU), Bangalore, building explainable AI systems, computer vision tools, and clear human-centered interfaces.

**Live Site:** https://abhilashpa.pages.dev

[![Live Portfolio](https://img.shields.io/badge/Live-abhilashpa.pages.dev-C8102E?style=flat-square)](https://abhilashpa.pages.dev)
[![GitHub](https://img.shields.io/badge/GitHub-Abhilash4767-0E1118?style=flat-square&logo=github)](https://github.com/Abhilash4767)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-abhilashpa2005-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/abhilashpa2005)

## Featured Projects

| Project | Domain | Stack | Links |
| --- | --- | --- | --- |
| **VeriVox: Deepfake Audio Detection** | AI & Security | React, Vite, FastAPI, PyTorch, Wav2Vec2, Librosa, SHAP | [Live Demo](https://abhilash4767-verivox-project.abhilash4767.workers.dev/) · [Source](https://github.com/Abhilash4767/verivox-project) |
| **Virtual Mouse with Dual Hand Gesture Control** | Computer Vision | Python, OpenCV, MediaPipe | [Source](https://github.com/Abhilash4767/virtual-mouse) |
| **CampusHire: Campus Placement Portal** | Full-Stack Web | React, Vite, Tailwind CSS, Chart.js, FastAPI, Cloudflare Workers, D1 SQLite | [Live Demo](https://campus-hire.abhilash4767.workers.dev) · [Source](https://github.com/Abhilash4767/campus-hire) |
| **Prism — Multi-Agent AI** | Full-Stack Web | Next.js 15, React 19, TypeScript, Tailwind CSS, Supabase, Dexie.js, Sandpack, Pyodide WASM, Capacitor, PWA | [Live Demo](https://ask-prism-ai.vercel.app) |

## Key Features

- **Interactive Waveform Explorer** — Scrub and click acoustic segments to preview how segment-level SHAP attribution communicates synthetic audio cues.
- **Filterable Projects & Case-Study Modals** — Filter work by domain (`AI & Security`, `Computer Vision`, `Full-Stack Web`) and inspect problem statements, architecture steps, and highlights.
- **Skills & Certifications Directory** — Category-filtered overview across languages, AI/ML, web engineering, design tools, and certifications (IBM, Udemy, Infosys Springboard, CCNA).
- **Direct Contact Form** — Validated inquiry form that sends messages directly to `abhilash4767@gmail.com` via FormSubmit (with a `mailto:` fallback), plus one-click email copying.
- **SEO & Performance Ready** — Configured with canonical URL, `robots.txt`, `sitemap.xml`, Open Graph / Twitter Card image (`og-image.jpg`), web app manifest, brand icons, JSON-LD structured data (`WebSite`, `Person`, `ProfilePage`), optimized WebP hero portrait, and Cloudflare Pages security/caching headers (`_headers`).

## Tech Stack

- **Framework & Build:** React 19, TypeScript, Vite 8
- **Styling & Icons:** Tailwind CSS v4, Lucide React
- **Fonts:** Bricolage Grotesque, Plus Jakarta Sans, IBM Plex Mono
- **Testing:** Node.js built-in test runner (`node:test`) with `tsx`
- **Hosting:** Cloudflare Pages (`https://abhilashpa.pages.dev`)

## Project Structure

```text
.
├── assets/
│   └── portrait-original.png    # High-resolution source portrait (excluded from dist/)
├── public/
│   ├── _headers                 # Cloudflare Pages security & caching headers
│   ├── assets/
│   │   └── portrait-abhi.webp   # Optimized hero portrait (960×945 WebP)
│   ├── apple-touch-icon.png
│   ├── favicon-48x48.png
│   ├── favicon.svg
│   ├── icon-192.png
│   ├── og-image.jpg             # 1200×630 social preview card
│   ├── robots.txt
│   ├── site.webmanifest
│   └── sitemap.xml
├── src/
│   ├── components/              # Page sections, header, footer, modal, waveform explorer
│   ├── data/
│   │   └── portfolio.ts         # Profile, metrics, projects, skills, and certificates
│   ├── utils/
│   │   ├── portfolio.ts         # Waveform, filtering, validation, and mailto helpers
│   │   └── portfolio.test.ts    # Unit tests for utility functions
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                   # Meta tags, Open Graph, JSON-LD, and noscript fallback
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

**Prerequisites:** Node.js 20+ and npm.

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:3000)
npm run dev

# Typecheck
npm run lint

# Run unit tests
npm test

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

## Deployment (Cloudflare Pages)

This site deploys as a static bundle to Cloudflare Pages using Wrangler:

```bash
npm run build
npx wrangler pages deploy dist --project-name=abhilashpa --branch=main
```

## Contact

- **Email:** abhilash4767@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/abhilashpa2005
- **GitHub:** https://github.com/Abhilash4767
