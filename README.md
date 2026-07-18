# MD Zamad Maruf — Portfolio

A premium, dark-themed portfolio for a **Civil Engineer & Architectural BIM Modeler**.
Built with **React + Vite + Tailwind CSS + Framer Motion + Lucide React**.

Signature moment: the **Engineering Drawings** section, where hovering a real
architectural blueprint morphs it into the finished 3D render — the same journey
from CAD to a coordinated BIM model.

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server (opens http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

> Requires Node.js 18+.

---

## Tech stack

| Purpose        | Library                    |
| -------------- | -------------------------- |
| UI framework   | React 18                   |
| Build tool     | Vite 5                     |
| Styling        | Tailwind CSS 3             |
| Animation      | Framer Motion 11           |
| Icons          | Lucide React               |
| Fonts          | Poppins (display) + Inter  |

---

## Project structure

```
zamad-portfolio/
├── index.html                 # Fonts + meta, mounts the app
├── vite.config.js
├── tailwind.config.js          # Design tokens: colors, shadows, animations
├── postcss.config.js
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── renders/            # 3D interior/exterior renders
│       ├── blueprints/         # CAD floor plans & elevations
│       ├── drawings/           # Blueprint-styled architectural sheets
│       └── Md-Zamad-Maruf-Resume.pdf
└── src/
    ├── main.jsx                # Entry point
    ├── App.jsx                 # Section composition
    ├── index.css               # Design system: glass, blueprint grid, tokens
    ├── data/                   # All content lives here — edit these files
    │   ├── site.js             # Profile, experience, education, certs
    │   ├── projects.js         # Gallery projects + categories
    │   ├── blueprints.js       # Drawing → render pairs
    │   └── tools.js            # Software, workflow steps, stats
    ├── hooks/
    │   ├── useMousePosition.js # Parallax on mouse move
    │   └── useCountUp.js       # Animated stat counters
    └── components/
        ├── ui/                 # Reusable primitives
        │   ├── Reveal.jsx          # Scroll-reveal wrapper
        │   ├── SectionHeading.jsx
        │   ├── GoldButton.jsx      # Magnetic button
        │   └── BlueprintBackdrop.jsx
        ├── Navbar.jsx          # Sticky, transparent, scroll-spy
        ├── Hero.jsx            # Full-screen render, parallax, tool cards
        ├── About.jsx           # Timeline, education, résumé
        ├── Projects.jsx        # Filterable masonry gallery + lightbox
        ├── BlueprintShowcase.jsx   # ★ Blueprint → render hover morph
        ├── Tools.jsx           # Animated proficiency cards
        ├── Workflow.jsx        # 5-step process
        ├── Stats.jsx           # Count-up metrics
        ├── Contact.jsx         # Glass form, map, socials
        ├── Footer.jsx
        └── FloatingContact.jsx # FAB + scroll progress bar
```

---

## Editing content

All copy and data are separated from the components. To update the site, edit
the files in **`src/data/`** — no component changes needed:

- **Personal details, experience, education** → `src/data/site.js`
- **Portfolio projects & categories** → `src/data/projects.js`
- **Blueprint ⇄ render pairs** → `src/data/blueprints.js`
- **Software, workflow, stats** → `src/data/tools.js`

To swap images, drop new files into `public/assets/…` and update the paths in
the data files.

### Design tokens

The palette and motion tokens are centralized in `tailwind.config.js`:

- Background `#0B1120` (`ink`)
- Primary gold `#F59E0B` (`gold`)
- Blueprint cyan `#8CE1FF` (`blueprint`)

---

## Notes

- **Contact form** opens the visitor's mail client via a `mailto:` link (no
  backend needed). To capture submissions server-side, wire the `handleSend`
  function in `Contact.jsx` to your form service (Formspree, Getform, etc.).
- **Social links** in `src/data/site.js` currently point to placeholder profile
  URLs — replace `linkedin` / `instagram` with the real handles.
- **Map** embeds Google Maps for Pune with no API key required.
- Respects `prefers-reduced-motion`, has keyboard focus states, and is fully
  responsive down to mobile.

---

© Anas Sanderwale. Built for a portfolio showcase.
