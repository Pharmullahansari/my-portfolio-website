# 🚀 Personal Portfolio Website

A premium, modern, and fully responsive personal portfolio website showcasing my software development projects, technical skills, and professional experience.

Built with a high-fidelity visual design, dynamic dark/light mode toggle, and rich micro-interactions.

---

## 📸 Website Preview

| Light Mode | Dark Mode |
| --- | --- |
| ![Light Mode](./src/assets/light-mode.png) | ![Dark Mode](./src/assets/dark-mode.png) |

---

## 🛠️ Tech Stack & Tools

- **Frontend Core:** React 19 (Hooks, Context, State Management)
- **Styling:** Tailwind CSS v4 (Custom color theme mapping, Glassmorphism, animations)
- **Build Tool:** Vite (Ultra-fast HMR and bundling)
- **Icons:** React Icons (`Fa`, `Si`, `Md` collections)
- **Linter & Tools:** Oxlint (High-performance JS/JSX linter)

---

## ✨ Key Features

1. **Interactive Skills Board:**
   - Redesigned skills categories (Frontend, Backend, Database, Tools).
   - Custom **brand-colored glowing aura effects** on hover for every tech chip (React glows cyan, Node.js glows green, JS glows yellow, etc.).
   - Dynamic scaling and micro-rotations on hover.
2. **Glassmorphism Theme Toggle:**
   - Fluid theme switcher between sleek Dark Mode (`slate-950` base) and clean Light Mode.
   - Smooth transition speeds across all components.
3. **Featured Projects Showcase:**
   - Grid layout of complex projects with custom tech badges.
   - Interactive project links directly linked to live deployments (e.g. Ansari Rental, Employee Management, Daily Progress Reports).
4. **Professional Work & Education Timeline:**
   - Chronological grid tree tracking academic degrees and professional developer roles.
5. **Contact Portal:**
   - Responsive email, LinkedIn, and Github profiles along with active location pins.

---

## 🚀 Getting Started

To run this project locally on your system, follow these steps:

### 1. Prerequisites
Ensure you have **Node.js** installed (v18 or higher recommended).

### 2. Clone and Install Dependencies
Navigate to the project root directory and run:
```bash
npm install
```

### 3. Run Developer Mode
Start the local Vite development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser to view the site.

### 4. Build for Production
To build the application code into optimized static assets (`dist` folder):
```bash
npm run build
```

---

## 📂 Project Structure

```
├── public/                 # Static assets
├── src/
│   ├── assets/             # Project images & illustrations
│   ├── components/         # Modular React Components (Hero, About, Skills, Projects, Navbar, etc.)
│   ├── data/               # Static portfolio config variables (portfolioData.jsx)
│   ├── App.jsx             # Root layout & global states
│   ├── index.css           # Tailwind configuration and premium utility styles
│   └── main.jsx            # React client mounting logic
├── package.json            # Scripts & project dependencies
└── vite.config.js          # Vite plugins and server setup
```

---

Designed & Developed by **Pharmullah Ansari**.
