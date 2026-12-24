# KiteFlow

**A full-stack stock trading and portfolio management platform** _(inspired by Zerodha Kite)_.  
Designed as a multi-service monorepo using the MERN stack, featuring a decoupled MVC backend, ES Modules, JWT authentication, and middleware-driven Joi request validation.

[![Live Frontend](https://img.shields.io/badge/Live_App-kiteflow.onrender.com-2563EB?style=for-the-badge)](https://kiteflow.onrender.com)
[![Live Dashboard](https://img.shields.io/badge/Dashboard-kiteflow--dashboard.onrender.com-0F172A?style=for-the-badge)](https://kiteflow-dashboard.onrender.com)
[![Backend API](https://img.shields.io/badge/API-kiteflow--api.onrender.com-16A34A?style=for-the-badge)](https://kiteflow-api.onrender.com)

---

## Table of Contents

- [Architecture Overview](#architecture-overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Local Development Setup](#local-development-setup)
- [Deployment Notes](#deployment-notes)
- [Future Roadmap](#future-roadmap)
- [Author](#author)

---

## Architecture Overview

KiteFlow is split into three independently deployed services communicating via environment-driven REST APIs and cross-origin configuration:

| Service                       | Directory    | Responsibility                                                                                                  | Production URL                            |
| :---------------------------- | :----------- | :-------------------------------------------------------------------------------------------------------------- | :---------------------------------------- |
| **Frontend (Landing & Auth)** | `frontend/`  | Public marketing pages, responsive navigation, user signup/login flows, and redirects to the trading terminal   | `https://kiteflow.onrender.com`           |
| **Trading Dashboard**         | `dashboard/` | Protected trading workspace with WatchList, Holdings, Orders, and interactive chart components                  | `https://kiteflow-dashboard.onrender.com` |
| **Backend API**               | `backend/`   | RESTful Express server using MVC architecture, MongoDB Atlas, JWT authentication, and Joi validation middleware | `https://kiteflow-api.onrender.com`       |

---

## Key Features

- **Decoupled Multi-Service Design:** Separate Vite + React builds for the public-facing site and the trading dashboard, backed by a single Express API.
- **MVC Backend Architecture:** Clean separation of concerns across `models/`, `controllers/`, `routes/`, `middleware/`, and `schemas/` for maintainability and testability.
- **Middleware-Based Joi Validation:** A reusable validation middleware (`backend/middleware/validate.js`) validates and sanitizes `/signup` and `/login` payloads against explicit Joi schemas (`backend/schemas/authSchema.js`) before controllers execute, returning consistent HTTP `400` error messages.
- **Authentication & Cross-Service Flow:** Password hashing, JWT-based authentication, and environment-configured redirects between `kiteflow` and `kiteflow-dashboard`.
- **Interactive Portfolio Terminal:** Material UI-powered dashboard featuring a real-time-style watchlist, holdings breakdown, order tracking, and data visualizations.
- **Production-Hardened Routing & Builds:** Configured SPA rewrite rules (`/* -> /index.html`) on Render Static Sites, strict case-sensitive ES Module imports for Linux builds, and sticky navigation layout.

---

## Tech Stack

- **Frontend & Dashboard:** React, Vite, Material UI (`@mui/material`, `@mui/icons-material`), CSS
- **Backend:** Node.js (ES Modules), Express.js, Joi, JSON Web Tokens (JWT)
- **Database:** MongoDB Atlas, Mongoose ODM
- **Hosting & Tooling:** Render (Web Service + Static Sites), Git & GitHub

---

## Project Structure

```text
KiteFlow/
├── backend/
│   ├── controllers/        # Business logic (e.g., authController.js)
│   ├── middleware/         # Reusable Express middleware (e.g., validate.js)
│   ├── models/             # Mongoose schemas & models
│   ├── routes/             # API route definitions (e.g., authRoutes.js)
│   ├── schemas/            # Joi validation schemas (e.g., authSchema.js)
│   ├── index.js            # Express app entry point, CORS, DB connection
│   └── package.json
├── dashboard/
│   ├── src/                # Kite trading terminal (WatchList, Holdings, Orders, Charts)
│   ├── index.html
│   └── package.json
├── frontend/
│   ├── src/
│   │   └── landing_page/   # Navbar, Footer, Home, Signup, and product pages
│   ├── index.html
│   └── package.json
└── README.md
```

---

## Environment Variables

Create a `.env` file inside each service folder for local development (or set them in the Render Dashboard for production). Do **not** include trailing slashes in URLs.

### `backend/.env`

| Variable        | Description                                                                                                                                |
| :-------------- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| `MONGO_URL`     | MongoDB Atlas connection string                                                                                                            |
| `JWT_SECRET`    | Secret key used for signing and verifying JWTs                                                                                             |
| `FRONTEND_URL`  | Allowed CORS origin for the landing/auth app (e.g., `[https://kiteflow.onrender.com](https://kiteflow.onrender.com)`)                      |
| `DASHBOARD_URL` | Allowed CORS origin for the trading dashboard (e.g., `[https://kiteflow-dashboard.onrender.com](https://kiteflow-dashboard.onrender.com)`) |

### `frontend/.env`

| Variable             | Description                                                                                                         |
| :------------------- | :------------------------------------------------------------------------------------------------------------------ |
| `VITE_API_URL`       | Base URL of the backend API (`[https://kiteflow-api.onrender.com](https://kiteflow-api.onrender.com)`)              |
| `VITE_DASHBOARD_URL` | URL of the trading dashboard (`[https://kiteflow-dashboard.onrender.com](https://kiteflow-dashboard.onrender.com)`) |

### `dashboard/.env`

| Variable            | Description                                                                                                         |
| :------------------ | :------------------------------------------------------------------------------------------------------------------ |
| `VITE_API_URL`      | Base URL of the backend API (`[https://kiteflow-api.onrender.com](https://kiteflow-api.onrender.com)`)              |
| `VITE_FRONTEND_URL` | URL of the landing/auth app for logout redirects (`[https://kiteflow.onrender.com](https://kiteflow.onrender.com)`) |

---

## API Endpoints

| Method | Endpoint  | Validation               | Description                                                                |
| :----- | :-------- | :----------------------- | :------------------------------------------------------------------------- |
| `POST` | `/signup` | `validate(signupSchema)` | Registers a new user, validates name/email/password, returns auth response |
| `POST` | `/login`  | `validate(loginSchema)`  | Authenticates an existing user, validates email/password, issues JWT       |

_All validation errors return a consistent JSON structure:_

```json
{
  "message": "Password must be at least 6 characters"
}
```
