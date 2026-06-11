<div align="center">

# 🚀 Akarshit Kumar — Portfolio Website

[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://mongodb.com/atlas)
[![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)](https://expressjs.com)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Deploy: Vercel](https://img.shields.io/badge/Deploy-Vercel-000?logo=vercel&logoColor=white)](https://vercel.com)

**Production-ready MERN Stack personal portfolio — crafted to impress top-tier recruiters.**

[🌐 Live Demo](https://akarshit-kumar.vercel.app) · [💼 Hire Me](mailto:aakarshitkumar2@gmail.com?subject=Hiring%20Opportunity) · [⚡ GitHub](https://github.com/Akarshit-kumarr)

</div>

---

## ✨ Features

- 🌀 Animated conic gradient border on circular profile photo
- ⌨️ Typing animation cycling through developer roles
- 🎯 Project filter by technology stack
- 📊 Animated stat counters triggered on scroll
- 📜 Scroll reveal animations (fade + slide) on all sections
- 📈 Scroll progress bar at top of page
- 🔝 Back to top button
- 📱 Fully responsive — mobile-first design
- 🔒 Branded loading screen on first visit
- 💌 Contact form → saves to MongoDB via Express API
- 🛡️ Rate limiting, CORS, Helmet security on backend

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite 5, CSS Variables, Framer Motion |
| **Backend** | Node.js 20, Express.js 4 |
| **Database** | MongoDB Atlas + Mongoose ODM |
| **Deploy Frontend** | Vercel |
| **Deploy Backend** | Render |
| **CI/CD** | GitHub Actions |

---

## 📁 Project Structure

```
akarshit-portfolio/
├── client/                         # React Frontend
│   ├── public/
│   │   ├── images/profile.jpg      # Profile photo
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/             # All UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Education.jsx
│   │   │   ├── Certifications.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── BackToTop.jsx
│   │   │   └── ScrollProgress.jsx
│   │   ├── data/
│   │   │   └── portfolioData.js    # All content — edit here
│   │   ├── hooks/
│   │   │   ├── useScrollReveal.js
│   │   │   └── useTypingEffect.js
│   │   ├── services/
│   │   │   └── contactService.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css               # All styles
│   ├── index.html
│   ├── vite.config.js
│   ├── vercel.json
│   ├── .env.example
│   └── package.json
│
├── server/                         # Express Backend
│   ├── config/db.js                # MongoDB connection
│   ├── controllers/
│   │   └── contactController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Contact.js              # Mongoose schema
│   ├── routes/
│   │   └── contactRoutes.js
│   ├── app.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── .github/workflows/deploy.yml    # CI/CD
├── render.yaml                     # Render deployment config
├── vercel.json
├── .gitignore
├── package.json                    # Root scripts
└── README.md
```

---

## 🚀 Quick Start

### 1 — Clone

```bash
git clone https://github.com/Akarshit-kumarr/portfolio-website.git
cd akarshit-portfolio
```

### 2 — Install All Dependencies

```bash
npm run install:all
```

### 3 — Configure Environment Variables

```bash
# Frontend
cp client/.env.example client/.env

# Backend
cp server/.env.example server/.env
# → Edit server/.env and add your MONGODB_URI
```

### 4 — Run Locally

```bash
npm run dev
# Frontend → http://localhost:5173
# Backend  → http://localhost:5000
```

---

## 📦 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Server health check |
| `POST` | `/api/contact` | Save contact form message |
| `GET` | `/api/contact` | List all messages |

**POST `/api/contact` — Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@company.com",
  "subject": "Hiring Opportunity",
  "message": "We'd love to connect..."
}
```

---

## 🚢 Deployment

### Frontend → Vercel

```bash
# Option A: CLI
cd client
npm run build
npx vercel --prod

# Option B: GitHub Integration
# 1. Push to GitHub
# 2. Import repo at vercel.com
# 3. Set Root Directory: client
# 4. Add env vars in Vercel Dashboard
```

### Backend → Render

1. Push to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo
4. Set **Root Directory**: `server`
5. **Build Command**: `npm install`
6. **Start Command**: `node server.js`
7. Add environment variables:
   - `MONGODB_URI` — your Atlas connection string
   - `FRONTEND_URL` — your Vercel URL
   - `NODE_ENV` — `production`

### Database → MongoDB Atlas

1. Create free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a database user
3. Whitelist all IPs (`0.0.0.0/0`) for Render access
4. Copy connection string into `server/.env` as `MONGODB_URI`

---

## ✏️ Customization

All content lives in one file — `client/src/data/portfolioData.js`.
Edit your name, projects, skills, experience, certifications, and contact info there.

---

## 🤝 Contributing

1. Fork the repo
2. Create your branch: `git checkout -b feature/my-feature`
3. Commit: `git commit -m 'Add my feature'`
4. Push: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">
  Built with ❤️ by <strong>Akarshit Kumar</strong><br/>
  <a href="mailto:aakarshitkumar2@gmail.com?subject=Hiring%20Opportunity">💼 Hire Me</a> ·
  <a href="https://github.com/Akarshit-kumarr">⚡ GitHub</a>
</div>
