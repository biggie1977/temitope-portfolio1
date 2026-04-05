# Olawole Temitope — Portfolio

Full-stack portfolio website for **Olawole Temitope**, Front-End Developer.

```
temitope-portfolio/
├── frontend/          # React + Vite application
└── backend/           # Express + MongoDB REST API
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)

---

### Frontend

```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
```

**Build for production:**
```bash
npm run build
npm run preview
```

---

### Backend

```bash
cd backend
cp .env.example .env   # Fill in your values
npm install
npm run dev            # http://localhost:5000
```

**Environment variables** (`.env`):

| Variable | Description |
|---|---|
| `PORT` | Server port (default: 5000) |
| `MONGO_URI` | MongoDB connection string |
| `EMAIL_USER` | SMTP sender email address |
| `EMAIL_PASS` | SMTP app password |
| `EMAIL_TO` | Where contact messages are forwarded |
| `CLIENT_URL` | Frontend origin for CORS |

---

## 📡 API Endpoints

### Contact
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/contact` | Submit a contact form message |
| `GET` | `/api/contact` | Get all messages (admin) |
| `PATCH` | `/api/contact/:id/status` | Update message status (admin) |

### Projects
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/projects` | Get all projects (filter: `?category=Frontend&featured=true`) |
| `GET` | `/api/projects/:id` | Get single project |
| `POST` | `/api/projects` | Create project (admin) |
| `PUT` | `/api/projects/:id` | Update project (admin) |
| `DELETE` | `/api/projects/:id` | Delete project (admin) |

### Health
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | API health check |

---

## 🛠️ Tech Stack

**Frontend:** React 18, React Router, Framer Motion, Axios, Vite  
**Backend:** Node.js, Express, MongoDB, Mongoose, Nodemailer, Helmet, express-validator

---

## 📁 Frontend Structure

```
frontend/src/
├── components/
│   ├── Navbar.jsx / .module.css
│   ├── Hero.jsx / .module.css
│   ├── About.jsx / .module.css
│   ├── Skills.jsx / .module.css
│   ├── Projects.jsx / .module.css
│   ├── Contact.jsx / .module.css
│   └── Footer.jsx / .module.css
├── pages/
│   └── Home.jsx
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
```

## 📁 Backend Structure

```
backend/
├── config/
│   ├── db.js           # MongoDB connection
│   └── email.js        # Nodemailer transporter
├── controllers/
│   ├── contactController.js
│   └── projectController.js
├── middleware/
│   └── validateContact.js
├── models/
│   ├── Contact.js
│   └── Project.js
├── routes/
│   ├── contact.js
│   └── projects.js
├── .env.example
└── server.js
```
