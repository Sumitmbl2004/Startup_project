# Startup Benefits & Partnerships Platform

A full-stack platform that provides early-stage startups, founders, and indie hackers access to exclusive SaaS deals and benefits.  
Certain deals are publicly accessible, while others require user authentication and verification.

This project was built as a full-stack assignment with a strong focus on **clarity of flow, correctness, and structure**.

---

## 🚀 Tech Stack

### Frontend
- **Next.js (App Router)**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- REST API integration

### Backend
- **Node.js**
- **Express.js**
- **MongoDB** with Mongoose
- **JWT-based authentication**
- RESTful APIs

---

## 🧠 Application Flow (End-to-End)

1. User visits the landing page and explores available deals
2. User registers or logs in
3. JWT token is issued and stored on the client
4. User browses deals (locked & unlocked)
5. User claims an eligible deal
6. Claimed deals appear in the user dashboard with status tracking

---

## 🔐 Authentication & Authorization

- Authentication is handled using **JSON Web Tokens (JWT)**
- Tokens are issued on login/register
- Protected routes validate JWT via middleware
- Only authenticated users can:
  - Claim deals
  - Access the dashboard
- Locked deals cannot be claimed by unverified users

---

## 🧩 Core Features

### ✅ Landing Page
- Premium SaaS-style layout
- Animated hero section
- Clear value proposition and CTA

### ✅ Deals Listing
- Fetches deals from backend
- Displays locked vs unlocked deals
- Smooth hover and transition effects

### ✅ Deal Details
- Full deal information
- Locked deal messaging
- Claim deal functionality

### ✅ Authentication
- Login and Register pages
- JWT stored securely on client
- Auth-aware navigation

### ✅ Dashboard
- Lists all claimed deals for the user
- Displays claim status (pending / approved)
- Protected route (requires login)

---

## 🔄 Backend API Overview

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Deals
- `GET /api/deals`
- `GET /api/deals/:id`
- `POST /api/deals` (admin/seed)

### Claims
- `POST /api/claims/:dealId`
- `GET /api/claims` (user dashboard)

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
