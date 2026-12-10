# Kajal Subhash Vishwakarma (kajal.*.ll) — Developer Portfolio

A responsive, authentic single-page portfolio and full-stack web application for **Kajal Subhash Vishwakarma** (`kajal.*.ll`), second-year B.Sc. Computer Science student at Pillai College of Arts, Commerce and Science, Mumbai.

Built with **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, and an integrated **Express** backend. Featuring projects across Web Programming, Python, DBMS, DSA, and Advanced Java.

---

## 🚀 Quick Start for VS Code on Windows 11

### Prerequisites
1. **Node.js** (v18, v20, or v22 recommended):
   Download and install from [nodejs.org](https://nodejs.org/) (check with `node -v` in PowerShell).
2. **VS Code**:
   Open VS Code and press `Ctrl + ~` to open the integrated terminal.

### Step-by-Step Commands

```powershell
# 1. Open the project folder in VS Code
cd /path/to/project

# 2. Install all dependencies
npm install

# 3. Start the development server (runs frontend + backend on port 3000)
npm run dev
```

Now open your browser and navigate to:
```
http://localhost:3000
```

---

## 🛠 Project Structure

```
├── data/
│   ├── messages.json        # Persisted contact form submissions
│   └── settings.json        # Persisted social & email settings
├── public/
│   └── resume.pdf           # Sample verified student resume PDF
├── src/
│   ├── components/
│   │   ├── About.tsx         # 2-column editorial bio, college info & quote
│   │   ├── BackToTop.tsx     # Floating smooth-scroll to top button
│   │   ├── Contact.tsx       # Form with client/server validation & status
│   │   ├── EditBar.tsx       # In-browser social links editor (?edit=1)
│   │   ├── Education.tsx     # B.Sc. CS details & skill credit courses
│   │   ├── Footer.tsx        # Brand monogram, navigation, copyright
│   │   ├── GitHubSection.tsx # Real GitHub profile & practice repositories
│   │   ├── Hero.tsx          # Asymmetric bento hero with animated reveal
│   │   ├── Marquee.tsx       # Continuous smooth ticker band
│   │   ├── Navbar.tsx        # Glassmorphic header with dark/light mode
│   │   ├── Projects.tsx      # Filterable tabs & expandable architecture
│   │   ├── Resume.tsx        # Curriculum Vitae action card
│   │   ├── ResumeModal.tsx   # Printable in-browser resume preview
│   │   ├── SectionHeading.tsx# Reusable section heading & reveal animations
│   │   └── Skills.tsx        # Categorized bento skills with honest status
│   ├── data/
│   │   └── content.ts        # Single source of truth for all content & copy
│   ├── hooks/
│   │   └── useTheme.ts       # Light/dark mode hook with localStorage sync
│   ├── lib/
│   │   └── scroll.ts         # Smooth scroll calculation helpers
│   ├── App.tsx               # Root component assembling all sections
│   ├── index.css             # Tailwind v4 configuration, theme variables & tokens
│   └── main.tsx              # React DOM mounting
├── uploads/
│   └── resume.pdf            # Resume file served by /api/resume
├── server.ts                 # Full-stack Express server with Vite middleware
├── package.json              # Scripts & dependencies
├── tsconfig.json             # TypeScript compiler settings
└── vite.config.ts            # Vite & Tailwind configuration
```

---

## ⚡ Features & Endpoints

- **Theme Toggle**: Light (warm off-white `#F9F8F6`) and Dark (`#121413`) with forest green accents (`#2D5A4C`).
- **Real Backend APIs**:
  - `GET /api` — Health check status
  - `POST /api/contact` — Validates name, email, message and saves to `data/messages.json`
  - `GET /api/resume/status` — Checks if resume is available
  - `GET /api/resume` — Directly downloads `Kajal-Vishwakarma-Resume.pdf`
  - `GET /api/settings` & `PUT /api/settings` — Reads and updates social links
- **Site Editor**:
  - Open `http://localhost:3000/?edit=1` to open the quick editor for changing LinkedIn, GitHub, or Email.
