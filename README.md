# Yashu Kumar — Senior Software Developer & Agentic AI Engineer Portfolio

A premium, highly interactive dark-themed personal portfolio showcasing **Yashu Kumar** — a Senior Software Developer specializing in Generative AI, RAG pipelines, autonomous Multi-Agent Systems, and scalable backend microservices.

Built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lenis Smooth Scrolling**. Optimized for flawless aesthetics, high-performance SEO discoverability, and custom branding.

---

## ⚡ Features & Modern Web Tech

- **React 18 & TypeScript**: For robust component-driven development and strict type safety.
- **Lenis Smooth Scroll**: Added buttery-smooth, inertia-based momentum scrolling mapped to the global scroll container.
- **Custom Video Autoplay with Sound Hint**: Premium hero video that autoplays muted (ensuring cross-browser compatibility) and prompts users with a gorgeous "Tap for Sound" pulse overlay, seamlessly unmuting on click and auto-muting/looping after the first play.
- **Micro-Animations**: Understated, elegant floating animations on corner decorative icons in the About section.
- **Framer Motion Integration**: Handles scroll-driven character text fades, component entrances, and fluid layout transitions.
- **Sleek Typography & Design**: Minimalist color palette, deep rich dark elements (`#0C0C0C`), and premium typography (Inter/Kanit Google Fonts).

---

## 🔍 Premium SEO & GEO Optimizations

This website is fully optimized for **search crawler dominance** to rank Yashu Kumar at the top when employers and clients search for software development and artificial intelligence roles:
- **Comprehensive Head Metadata**: High-ranking keywords, search descriptions, canonical references, author tags, and robot crawl permissions configured in `index.html`.
- **Search Console Files**: 
  - **[robots.txt](public/robots.txt)**: Configured to index all routes and direct crawlers to the sitemap.
  - **[sitemap.xml](public/sitemap.xml)**: Live weekly sitemap pointing to `https://yashuai.vercel.app/` for efficient search engine crawling.
- **Geographic Localized SEO**: Embedded coordinates and region codes (`geo.region`, `geo.position`, `ICBM` representing India) to boost local and regional search discovery metrics.
- **JSON-LD Schema Markup**: Embedded a comprehensive, valid Schema.org `Person` graph in the head, describing professional titles, precise tech stack skills (`knowsAbout`), and code/social links to index Yashu's profile correctly.
- **Branded Browser Favicon**: Customized the browser's tab icon logo (`Yashu.png`) and `apple-touch-icon` for professional browser-tab representation.

---

## 📂 Project Structure

```
src/
├── App.tsx                    # Exposes Lenis instance globally and mounts sections
├── main.tsx                   # React entry
├── index.css                  # Modern CSS styles & global custom classes
└── components/
    ├── HeroSection.tsx        # Video hero, name, magnetic text, smart audio loop controls
    ├── AboutSection.tsx       # Bio, animated text, skills grid, floating micro-animations
    ├── ExperienceSection.tsx  # Customized timeline of professional internships/roles
    ├── ServicesSection.tsx    # Technical capabilities (AI, RAG, Microservices, Cloud)
    ├── ProjectsSection.tsx    # Scroll-driven parallax/sticky project cards
    ├── ContactSection.tsx     # Direct CTA buttons, contact detail links
    │
    ├── ContactButton.tsx      # Premium gradient pill CTA
    ├── LiveProjectButton.tsx  # Ghost outline pill button
    ├── FadeIn.tsx             # framer-motion entry transitions
    ├── Magnet.tsx             # Premium mouse-following magnetic overlay
    └── AnimatedText.tsx       # Character-by-character scroll-revealed text
```

---

## 💼 Core Sections

1. **Hero** — Features an intro loop video, a stunning reactive unmute overlay, responsive name title, and auto-scroll logic on video end.
2. **About** — Bio of a Product-based Software Developer + interactive floating icons + detailed skills grouped by:
   - **Languages**: Python, SQL, JavaScript, HTML, CSS
   - **AI/ML & GenAI**: LangChain, LangGraph, RAG, LLMs, Multi-Agent Systems, Mistral, OpenAI, PyTorch
   - **Backend & Frameworks**: Node.js, Express, FastAPI, Flask, React
   - **Databases & Tools**: MySQL, PostgreSQL, Docker, Kubernetes, MongoDB, Redis, ChromaDB, Elasticsearch
3. **Experience** — Customized timeline:
   - **Software Developer** @ Sarv.com (April 2025 - Present)
   - **Software Developer Intern** @ Sarv.com (Nov 2024 - Mar 2025)
   - **Web Developer Intern** @ Zucol Solutions (Nov 2025)
   - **Web Development Intern** @ CodTech IT Solutions (July 2024 - Aug 2024)
4. **Services** — Generative AI, RAG, Backend Microservices, Cloud & Orchestration, Full-Stack AI Integration.
5. **Projects** — Interactive parallax cards showing 100% real, custom screenshots:
   - **IronForge** (Project 1, formerly AutoDev) — Enterprise Cloud Infrastructure & Edge Deployments engine. Previews: `/ironforge-home.png`, `/ironforge-visualizer.png`, `/ironforge-provision.png`.
   - **ResearchMind** (Project 2, formerly DocuMind AI) — Multi-agent collaborative research builder. Previews: `/researchmind-home.png`, `/researchmind-intro.png`, `/researchmind-sources.png`.
   - **EV Vehicle health prediction system** (Project 3) — Machine learning model for EV batteries. Previews: `/ev-health-form.png`, `/ev-health-card.png`.
   - **Student Result Prediction** (Project 4) — Performance evaluation tool. Previews: `/student-result-form.png`, `/student-result-passed.png`.
   - **Pet Care System** (Project 5) — Full-stack Pawfect Care dashboard. Previews: `/pet-care-home.png`, `/pet-care-about.png`, `/pet-care-login.png`.
6. **Contact** — Quick CTAs to Email, LinkedIn, GitHub, and WhatsApp.

---

## 🛠️ Local Development

### 1. Installation
Install the project dependencies:
```bash
npm install
```

### 2. Run the Development Server
Launch the local Vite server:
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

### 3. Production Build
Compile optimized assets for hosting:
```bash
npm run build
```
Verify the production build locally:
```bash
npm run preview
```

---

## 🚀 One-Click Deployment

This project is configured for seamless deployment to **Vercel**, **Netlify**, or **GitHub Pages**:
1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com/new) or [Netlify](https://app.netlify.com/).
3. Connect your repository and select **Vite** as the framework preset.
4. Click **Deploy**. No additional configurations or environment variables are needed!

---

## 🤝 Credits

Designed & Built with ❤️ by **Yashu Kumar**
- **Email**: [yashu65work@gmail.com](mailto:yashu65work@gmail.com)
- **LinkedIn**: [linkedin.com/in/yashu-kumar-068/](https://linkedin.com)
- **GitHub**: [github.com/Yashu068](https://github.com/Yashu068)
