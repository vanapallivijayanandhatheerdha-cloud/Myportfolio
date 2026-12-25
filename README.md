# Vanapalli Vijayanandha Theerdha — Personal Portfolio

A modern, responsive personal developer portfolio built with **React**, **Vite**, **CSS3**, and **Lucide React** as part of the **ShadowFox Full Stack Developer Internship**.

## Features

- **Dark-First Modern Design**: Built around `#080B16`, `#101629`, `#151D33` surfaces with Electric Blue (`#3B82F6`) and Purple (`#8B5CF6`) accents, plus an optional clean Light Mode toggle.
- **Responsive Across All Breakpoints**: Mobile-first CSS supporting `320px–480px` (mobile), `481px–768px` (tablet), `769px–1024px` (laptop), and `1025px+` (desktop) with zero horizontal overflow.
- **Sticky Navigation & Active Section Tracking**: Smooth scrolling, IntersectionObserver-based active section highlighting, and an accessible mobile drawer menu.
- **Complete Portfolio Sections**:
  - **Hero**: Personal introduction, `"VT"` initials developer card, CTA buttons, social link placeholders, and Resume download handler.
  - **About Me**: Academic summary, career objective, and key highlight cards.
  - **Education**: Vertical timeline covering B.E. CSE (RNS Institute of Technology), Class XII (BIEAP), and Class X (BSEAP).
  - **Technical Skills & Tools**: Categorized skill cards (Python, C, JavaScript, HTML, CSS, React, MySQL, OOP) and developer tools (VS Code, Postman, Git, GitHub).
  - **Projects**: CSS-illustrated cards for *ShopSphere – E-Commerce Website*, *Multi-Layer AI and IoT Based Personal Safety Monitoring and Emergency Alert System*, and *Library Management System*.
  - **Certifications & Interests**: NPTEL and NASSCOM / FutureSkills Prime credentials alongside personal interests.
  - **Contact**: Validated contact form with Formspree support and a direct `mailto:` fallback.

## Project Structure

```text
theerdha-portfolio/
├── public/
│   ├── favicon.svg
│   └── RESUME_PLACEHOLDER.txt   # Place your resume.pdf here as public/resume.pdf
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Interests.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── SocialIcons.jsx
│   │   └── Tools.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Getting Started Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the development server**:
   ```bash
   npm run dev
   ```
3. Open the local URL shown in the terminal (typically `http://localhost:5173`).

## Building for Production

```bash
npm run build
```

Preview the production bundle locally:
```bash
npm run preview
```

## Configuration

- **Resume PDF**: Place your original resume PDF at `public/resume.pdf`. The **Download Resume** button in the Hero section will automatically serve it.
- **Social Links & Project URLs**: Update `socialLinks` and `projectsList` (`githubUrl`, `liveUrl`) in `src/data/portfolioData.js` when your URLs are ready.
- **Contact Form (Formspree)**:
  1. Create a form at [Formspree](https://formspree.io/) and copy your endpoint URL.
  2. Create a `.env` file based on `.env.example` and set:
     ```env
     VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
     ```
  3. Until configured, the contact form validates all inputs and offers a direct email fallback.

## Deploying to Vercel via GitHub

1. Push this repository to your GitHub account.
2. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository. Vercel automatically detects Vite via `vercel.json`:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. (Optional) Add `VITE_FORMSPREE_ENDPOINT` under **Project Settings → Environment Variables**.
5. Click **Deploy**.
