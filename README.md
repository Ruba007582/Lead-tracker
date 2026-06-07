# 🐼 Panda Lead Finder

A professional B2B lead management web app for **Teknovara Solutions** — built with **React + Firebase**.

Manage your Chennai leads, send personalised cold emails and WhatsApp messages, and track your outreach pipeline — all in one place.

---

## ✨ Features

- **20 Pre-loaded Chennai Leads** — Gym, Salon, Clinic, Education, Cafe, Hotel, Real Estate
- **Cold Email Generator** — AI-crafted, personalised cold email per lead with one-click copy
- **WhatsApp Message Generator** — Pre-written WA message with direct "Open in WhatsApp" button
- **Pipeline Status Tracking** — New → Contacted → Interested → Closed / Rejected
- **Firebase Firestore Backend** — Real-time sync across devices
- **Add Custom Leads** — Add any business manually
- **Filter & Search** — By category, priority, status, score
- **Opportunity Score** — 1–10 score per lead with visual indicator
- **Sent Tracking** — Track which leads received emails / WhatsApp messages

---

## 🚀 Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project → Enable **Firestore Database** (in test mode for now)
3. Go to Project Settings → Your Apps → Add Web App
4. Copy your config and paste it into `src/firebase.js`:

```js
const firebaseConfig = {
  apiKey: "AIzaSyBgDyeFCC9t6IqP7LY__CAUFjqBTxUeoos",
  authDomain: "pandalead-50c5e.firebaseapp.com",
  projectId: "pandalead-50c5e",
  storageBucket: "pandalead-50c5e.firebasestorage.app",
  messagingSenderId: "716480506385",
  appId: "1:716480506385:web:db92f2c472a18437391fb0",
  measurementId: "G-0C6QYWF180"
};

> **Note:** If Firebase is not configured, the app automatically falls back to local in-memory data so you can still use all features.

### 3. Run the app

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 📁 Project Structure

```
panda-lead-finder/
├── src/
│   ├── App.jsx              # Main UI — all components
│   ├── main.jsx             # React entry point
│   ├── index.css            # Global styles
│   ├── firebase.js          # Firebase config ← UPDATE THIS
│   ├── data/
│   │   └── leads.js         # 20 pre-loaded leads + company info
│   ├── hooks/
│   │   └── useLeads.js      # Firebase Firestore CRUD
│   └── utils/
│       └── templates.js     # Email + WhatsApp template generator
├── index.html
├── package.json
└── vite.config.js
```

---

## 🏗 Build for Production

```bash
npm run build
```

Deploy the `dist/` folder to Firebase Hosting, Vercel, or Netlify.

---

## 🔧 Customise Your Company Info

Edit `src/data/leads.js` — the `COMPANY_INFO` object:

```js
export const COMPANY_INFO = {
  name: "Teknovara Solutions",
  phone: "+91-XXXXXXXXXX",
  email: "sales@teknovarasolutions.com",
  website: "https://teknovarasolutions.com",
  ...
};
```

---

## 📊 Firestore Data Model

Collection: `leads`

Each document:
```json
{
  "name": "Business Name",
  "category": "Gym",
  "phone": "+91 XXXXX XXXXX",
  "email": "",
  "rating": 4.9,
  "reviews": 423,
  "address": "Chennai",
  "score": 9,
  "priority": "High",
  "status": "new",
  "emailSent": false,
  "whatsappSent": false,
  "problems": ["Problem 1", "Problem 2"],
  "saasOpportunity": "Website + booking system",
  "notes": ""
}
```

---

## 🐼 Built with

- React 18
- Vite
- Firebase 10 (Firestore)
- Syne + DM Sans (Google Fonts)
