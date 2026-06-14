# ⚽ SUWON FOOTBALL FEDERATION

A modern football management system built with Vanilla JavaScript + Firebase.  
It includes real-time player management, admin dashboard, authentication, squad control system, and PDF export functionality.

---

## 🚀 Live Demo
- 🌐 Live Project: https://your-project.netlify.app  
- 🔐 Admin Panel: /admin/login.html  

---

## 📌 Features

### 👤 Player System
- Player registration form
- Firebase Firestore data storage
- Position auto-normalization (GK, DEF, MID, ST)
- Squad status system: Starter / Bench
- Real-time updates with Firestore

### 🧑‍💼 Admin Dashboard
- Firebase Authentication login
- Live player table (real-time sync)
- Starter / Bench toggle system
- Delete player functionality
- Live search filter
- Player statistics dashboard

### 📄 PDF Export System
- Export all players to PDF
- Auto-generated report with logo
- Date & time stamp
- Multi-page support
- Clean table layout

### ⚽ Squad Logic
- Starter / Bench status toggle
- Color-based UI indicator
- Auto captain system (random selection logic)
- Fully synced across all pages

### 🔐 Authentication
- Firebase Email/Password login
- Protected admin dashboard
- Auto redirect if not logged in

---

## 🧱 Project Structure

SUWON-FOOTBALL_FEDERATION/
│
├── public/
│
│ ├── index.html
│ ├── style.css
│ ├── app.js
│
│ ├── firebase/
│ │ └── firebase-config.js
│
│ ├── assets/
│ │ ├── rasm1.jpg
│ │ ├── rasm2.png
│ │ └── rasmLogo.png
│
│ ├── field/
│ │ ├── field.html
│ │ ├── field.css
│ │ └── field.js
│
│ └── admin/
│ ├── login.html
│ ├── login.js
│ ├── dashboard.html
│ ├── dashboard.css
│ └── dashboard.js
│
├── README.md
└── netlify.toml

---

## ⚙️ Tech Stack
- HTML5
- CSS3 (Responsive UI)
- JavaScript (ES6 Modules)
- Firebase (Firestore + Auth)
- jsPDF (PDF Export)

---

## 🔥 Firebase Setup

1. Create Firebase project  
2. Enable Authentication (Email/Password)  
3. Enable Firestore Database  
4. Add firebase-config.js

---
