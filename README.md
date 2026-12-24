# Nayaz Ahmed — Personal Portfolio

**Live portfolio:** [nayaz-portfolio-ivory.vercel.app](https://nayaz-portfolio-ivory.vercel.app/)

A responsive portfolio for Nayaz Ahmed, an Information Technology student at VNR VJIET. It presents his experience, projects, education, achievements, coding profiles, and contact details, with a dedicated page for selected quotes.

## Features

- Responsive single-page portfolio and a separate Quotes page
- Light and dark themes, including a mobile navigation menu
- Project, experience, education, achievements, and coding profile sections
- Contact form backed by MongoDB
- Resume download and social profile links

## Technology

- **Frontend:** React, Vite, React Router
- **Backend:** Node.js, Express
- **Database:** MongoDB
- **Hosting:** Vercel

## Project structure

```text
portfolio/
├── api/       # Vercel serverless entry points
├── backend/   # Express app, MongoDB access, and contact model
├── frontend/  # React app, styles, assets, and portfolio content
├── README.md
└── vercel.json
```

Portfolio content is maintained in `frontend/src/data/portfolio.js`. To update the site, edit that file and deploy the changes. The frontend README contains a detailed guide to editing content, photos, sections, and styles.

## Run locally

Requires Node.js 22.12 or newer and a MongoDB instance for contact form submissions.

```powershell
npm install
Copy-Item backend/.env.example backend/.env
npm run dev:backend
```

In a second terminal, from the project root:

```powershell
npm run dev:frontend
```

Open the local URL shown by Vite, usually `http://localhost:5173`. Configure `MONGODB_URI` in `backend/.env` for your local or hosted database. Keep credentials private; environment files are excluded from Git.

## Build

```powershell
npm run build
npm start
```

The local Express server serves the built site and API at `http://127.0.0.1:3001`.

## Deployment

The project is configured for Vercel from the repository root. The deployed site is [nayaz-portfolio-ivory.vercel.app](https://nayaz-portfolio-ivory.vercel.app/). Contact submissions require a hosted MongoDB connection configured as a server-side environment variable in Vercel.
