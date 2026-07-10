# AI Resume Bullet Generator

Turn a plain-language project description into sharp, ATS-friendly resume
bullet points — instantly, privately, and with **no paid API**.

Built for students and early-career professionals who know what they built
but struggle to phrase it the way recruiters and applicant-tracking systems
expect.

![tech](https://img.shields.io/badge/React-18-149ECA) ![tech](https://img.shields.io/badge/Vite-5-646CFF) ![tech](https://img.shields.io/badge/TailwindCSS-3-38BDF8) ![tech](https://img.shields.io/badge/Framer_Motion-11-EF3081)

---

## ✨ Features

- Clean, modern, fully responsive UI
- Dark, glassmorphism visual theme with a custom "ink & foil" color system
- Four simple inputs: project name, technologies, description, your contribution
- Generates **3–5 professional resume bullets** using a local, rule-based
  engine — no network call, no API key, no cost
- Technology-aware phrasing (React, Node.js, Python, MongoDB, SQL, FastAPI,
  AWS, TensorFlow, and 40+ more, grouped by category)
- Bullets open with strong action verbs (Designed, Developed, Implemented,
  Optimized, Integrated, Engineered, Automated, Improved…) and include
  measurable impact language where it fits naturally
- Copy a single bullet, or copy the whole list at once
- Download all bullets as a `.txt` file
- Clear form in one click
- Live character counters on every field
- Smooth Framer Motion animations, including a signature "before → after"
  typewriter demo in the hero
- Simulated loading state while bullets are generated

---

## 🖥️ Tech Stack

| Layer       | Choice                          |
|-------------|----------------------------------|
| Framework   | React 18 (functional components + hooks) |
| Build tool  | Vite 5                          |
| Styling     | Tailwind CSS 3 (custom theme tokens) |
| Animation   | Framer Motion                   |
| Icons       | lucide-react                    |
| Logic       | Plain JavaScript template engine (no LLM/API) |

No backend, no database, no environment variables required.

---

## 📁 Project Structure

```
resume-bullet-generator/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Hero.jsx              # Hero section + signature transformation demo
│   │   ├── Features.jsx          # Feature card grid
│   │   ├── GeneratorForm.jsx      # Main form: inputs, validation, generate/clear
│   │   ├── GeneratingIndicator.jsx# Loading state shown while "generating"
│   │   ├── ResultsPanel.jsx      # Generated bullets: copy / copy all / download
│   │   ├── Footer.jsx             # Attribution + "Built for Digital Heroes" link
│   │   └── GlassCard.jsx          # Shared glassmorphism surface
│   ├── utils/
│   │   ├── bulletGenerator.js     # The rule-based bullet generation engine
│   │   └── useTypewriter.js       # Small hook powering the hero's type effect
│   ├── App.jsx                    # Page composition
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Tailwind layers + glassmorphism utilities
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── package.json
└── README.md
```

---

## 🧠 How bullet generation works

`src/utils/bulletGenerator.js` is a self-contained, dependency-free engine:

1. **Parses** the technologies field into individual tools (split on commas,
   `&`, and "and").
2. **Categorizes** each technology (frontend, backend, database, mobile,
   data/ML, cloud/DevOps, third-party API, or generic language) using a
   keyword map.
3. **Builds bullets**:
   - An overview bullet grounded in the user's own project description.
   - Up to three category-specific bullets (e.g. a frontend bullet, a
     backend bullet, a database bullet), each opening with a strong action
     verb and naturally naming the matched technologies.
   - A bullet grounded in the user's stated personal contribution.
   - Generic fallback bullets top up the list if fewer than 3 were produced.
4. **Adds measurable impact** phrases (e.g. "reducing load time by 30%") to
   roughly half the bullets, so the result reads like a real resume rather
   than a stats sheet.
5. Uses a seeded pseudo-random generator (based on the input text) so verb
   and phrasing variety feels natural, while the same input always produces
   the same output.

Nothing here calls an external AI API — it's template logic, so it runs
instantly and works completely offline.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18+ and npm

### Install & run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

The production build is emitted to `dist/`.

---

## ☁️ Deploying to Vercel

**Option A — Vercel dashboard**
1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Vite. Confirm these settings (they're the defaults):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**. No environment variables are needed.

**Option B — Vercel CLI**
```bash
npm install -g vercel
vercel        # first deploy, follow the prompts
vercel --prod # subsequent production deploys
```

That's it — since there's no backend or API key, deployment is entirely
static and requires zero configuration.

---

## ✏️ Customizing

- **Colors/type:** edit the `ink`, `paper`, `brass`, and `teal` palettes and
  the `fontFamily` block in `tailwind.config.js`.
- **Bullet vocabulary:** edit `ACTION_VERBS`, `IMPACT_PHRASES`,
  `CATEGORY_KEYWORDS`, and `CATEGORY_TEMPLATES` in
  `src/utils/bulletGenerator.js` to add technologies or change phrasing.
- **Footer details:** update the name, email, and link in
  `src/components/Footer.jsx`.

---

## 👤 Credits

**Built by:** Archita Nandi
**Email:** your-email@example.com
**Built for:** [Digital Heroes](https://digitalheroesco.com)
