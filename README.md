# Personal Portfolio Website — Akarsh Pratap Singh

A modern, dual-track **Full-Stack & ML/AI Developer** portfolio built with **React, Vite, Tailwind CSS, and GSAP**. Inspired by cyber-terminal aesthetics, it opens with an interactive **Full-Stack Dev vs. ML / AI Dev** split-screen selector and flows into a dark obsidian (`#030806`) & neon emerald (`#00ff88`) single-page experience.

## Live Demo

**Vercel:** [https://akarsh-portfolio-roan.vercel.app/](https://akarsh-portfolio-roan.vercel.app/)

## Key Features

- **VS Split-Screen Entry:** Interactive `Full-Stack Developer` vs. `ML / AI Developer` chooser (`/`), plus a combined portfolio track switcher in the navbar.
- **Cyber-Terminal Aesthetic & Motion:** Subtle CRT scanlines, custom glowing cursor, double-text hover-roll navigation, scramble-text section headings, and scroll-scrubbed timeline progress.
- **Pinned Projects Showcase:** Desktop GSAP horizontal scroll-pinned showcase featuring **Appointy**, **Vision Detection Studio**, **Newtonite Ops**, **SIH-CargoConnect**, **Sundown Studio Recreation**, and **Memory Card Game**, with a toggle to view all repositories.
- **Interactive 3D Tech Stack Globe:** Draggable 3D spherical skill cloud synced on hover with a terminal module inspector (`akarsh@dev: ~/skills`).
- **Searchable Certifications Gallery:** Filterable credentials (`Internships`, `DSA & SQL`, `Python`) with a click-to-preview modal for PDFs and PNGs.
- **Terminal Contact Form:** Wired to Formspree (`~/contact — new-message.sh`) alongside GitHub, LinkedIn, Email, and resume download.

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS, React Router (`HashRouter`)
- **Animations & UI:** GSAP (`ScrollTrigger`, `@gsap/react`), `react-fast-marquee`, `lucide-react`
- **Forms:** Formspree

## Project Structure

```text
Personal-Portfolio-Website/
├── public/
│   └── assets/
│       ├── akarsh-photo.jpg
│       ├── AkarshResume.pdf
│       ├── certs/               # Internship & course certificates (PDF / PNG)
│       └── projects/            # Project preview screenshots
├── src/
│   ├── components/
│   │   ├── CornerCard.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── ScrambleHeading.jsx
│   │   ├── SocialMarquee.jsx
│   │   └── TechGlobe.jsx
│   ├── data/
│   │   └── portfolio.js         # Centralized profile, projects, skills & certs data
│   ├── hooks/
│   │   └── useTextScramble.js
│   ├── pages/
│   │   ├── SplitEntry.jsx       # Full-Stack vs ML/AI split-screen selector
│   │   └── WebPortfolio.jsx     # Main portfolio view
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Contact

- **GitHub:** [github.com/iamakarsh](https://github.com/iamakarsh)
- **LinkedIn:** [linkedin.com/in/iamakarsh](https://www.linkedin.com/in/iamakarsh)
- **Email:** [akarshpratapsingh9@gmail.com](mailto:akarshpratapsingh9@gmail.com)
