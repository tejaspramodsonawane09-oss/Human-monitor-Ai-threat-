# Explain-Alert AI

**Explainable & Accountable AI Alert System for Policing and Public Safety**

> *"AI must explain before it acts"*

A demo web application demonstrating how AI-generated policing alerts must be **explainable**, **confidence-aware**, and **human-approved** before any action is taken.

---

## 🎯 Project Focus

- **Explainable AI** – Every alert includes human-readable explanations
- **Human-in-the-Loop** – No decision without human approval
- **Accountability** – Full audit trail of all decisions
- **Trust & Fairness** – Transparency in AI confidence and risk

**This is a SAFE DEMO PROJECT** – Not real surveillance. Simulated data only.

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install all dependencies (root + client)
npm run install:all

# Start both backend and frontend
npm run dev
```

### Manual Setup

```bash
# 1. Install root dependencies
npm install

# 2. Install client dependencies
cd client && npm install

# 3. Start backend server (Terminal 1)
npm run server

# 4. Start frontend (Terminal 2)
npm run client
```

### Access the App

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3001

### If `npm run dev` Fails (e.g. spawn EPERM on Windows)

Run the server and client in **two separate terminals**:

```bash
# Terminal 1 – Backend
npm run start:server

# Terminal 2 – Frontend  
npm run start:client
```

---

## 📁 Project Structure

```
explain-alert-ai/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── data/           # Mock data & API calls
│   │   └── App.jsx
│   └── package.json
├── server/                 # Express backend
│   ├── index.js            # API server
│   ├── mockAI.js           # Mock AI logic
│   └── auditLog.js         # Audit storage
├── package.json
└── README.md
```

---

## 🔧 Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Recharts, Lucide React
- **Backend:** Node.js, Express
- **AI:** Mock/simulated logic only

---

## 📄 License

MIT – For educational and demonstration purposes only.
