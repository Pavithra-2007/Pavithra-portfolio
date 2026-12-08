# Pavithra Muthusamy — Portfolio

A personal portfolio showcasing my work, technical skills, education, certificates, and achievements. The site is built with React and Vite and uses a teal visual theme.

**Live portfolio:** [pavithra-portfolio-ten.vercel.app](https://pavithra-portfolio-ten.vercel.app/)

## Features

- Responsive portfolio sections for About, Skills, Qualifications, Projects, Certificates, Achievements, and Contact
- Floating section navigation that adapts for desktop and mobile
- Project cards with technology labels, repository links, and demos where available
- Certificate gallery and downloadable resume
- Scroll reveal, hover, and hero animations, with reduced-motion support
- Teal theme tokens and reusable React components

## Tech stack

- React 18
- JavaScript (ES modules)
- Vite 5
- Tailwind CSS 3
- Lucide React, React Icons, and Iconify

## Run locally

The Vite application is inside the `portfolio/` directory. Run these commands from the repository root:

```bash
cd portfolio
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Repository layout

```text
Pavithra-portfolio/
├── README.md
└── portfolio/
    ├── public/              # Images and downloadable public files
    ├── src/
    │   ├── components/      # Portfolio sections and shared UI
    │   ├── data/content.js  # Portfolio copy, links, and section data
    │   ├── App.jsx          # Page composition
    │   └── index.css        # Global styles
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

## Updating portfolio content

Most profile, skill, project, qualification, certificate, and achievement data is maintained in `portfolio/src/data/content.js`. Public images and the downloadable resume are served from `portfolio/public/`; reference them in the app using root-relative paths such as `/profile.png`.

## Contact form

The current form is a front-end interaction only. It displays a local confirmation message and does not send email. A form service or backend integration is needed to deliver submissions.

## Deployment

The live site is hosted on Vercel. The production deployment is managed through the repository's existing Git integration.
