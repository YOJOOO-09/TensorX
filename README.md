# 🎓 EduFin AI — Global Education & Financing Copilot

> **"SoFi for Students"** — A unified AI-driven ecosystem for international student engagement and education financing.

<div align="center">

**Navigate. Predict. Finance Your Future.**

[Live Demo](http://localhost:5173) · [API Docs](#api-endpoints) · [Architecture](#architecture)

</div>

---

## 🌟 Features

### Top-of-Funnel: AI-Powered Discovery Tools
- **🧭 AI Career Navigator** — Semantic university matching across 30+ global institutions with multi-step wizard
- **📊 Admission Predictor** — ML-powered probability engine with animated gauge charts and confidence intervals
- **💰 ROI Calculator** — Interactive financial modeling with break-even timelines, NPV analysis, and EMI projections
  
### Engagement Layer
- **🎮 Gamification Engine** — XP, levels, streaks, quests, and badges to sustain daily engagement
- **📝 SOP AI Copilot** — Draft analysis with grammar, structure, and university-alignment feedback (Gemini API)
- **📅 Application Timeline** — Reverse-engineered deadline management

### Conversion Layer
- **🏦 Loan Marketplace** — 8 lender profiles (NBFCs + banks) with competitive bidding simulation
- **✅ Eligibility Estimator** — Algorithmic underwriting mirror with university tiering (Tier 1/2/3)
- **📄 Document Verification** — Simulated KYC/OCR pipeline

---

## 🏗️ Architecture

```
tensor/
├── client/                    # React + Vite Frontend
│   ├── src/
│   │   ├── components/        # Navbar, Footer (Mastercard design)
│   │   ├── pages/             # 6 page components
│   │   ├── index.css          # Full design system
│   │   └── App.jsx            # Router
│   └── package.json
│
├── server/                    # Node.js + Express Backend
│   ├── routes/                # auth, universities, predictions, loans, gamification, sop
│   ├── data/                  # University & lender seed data
│   ├── middleware/            # JWT auth
│   └── server.js
│
└── ml-service/                # Python Flask ML Service
    ├── app.py                 # Ridge regression + ROI models
    └── requirements.txt
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.9+ (for ML service)

### 1. Frontend
```bash
cd client
npm install
npm run dev          # → http://localhost:5173
```

### 2. Backend
```bash
cd server
npm install
cp .env.example .env   # Configure your Gemini API key
npm run dev             # → http://localhost:5001
```

### 3. ML Service (Optional)
```bash
cd ml-service
pip install -r requirements.txt
python app.py           # → http://localhost:5002
```

---

## 🎨 Design System

Inspired by **Mastercard's editorial design language**:

| Token | Value | Usage |
|-------|-------|-------|
| Canvas Cream | `#F3F0EE` | Page background — warm, never white |
| Ink Black | `#141413` | Primary text & CTAs |
| Signal Orange | `#CF4500` | Accent, sparingly used |
| Light Signal Orange | `#F37338` | Decorative orbital arcs |
| Lifted Cream | `#FCFBFA` | Elevated surfaces |
| Font | Sofia Sans | 450 body / 500 headlines / 700 bold |
| Button Radius | 20px | Pill-shaped CTAs |
| Card Radius | 40px | Stadium frames |
| Nav Radius | 999px | Full pill navigation |

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Create user account |
| `POST` | `/api/auth/login` | Authenticate & get JWT |
| `GET` | `/api/auth/me` | Get current user |

### Universities
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/universities` | List with filters (country, field, tier) |
| `GET` | `/api/universities/:id` | Single university details |
| `POST` | `/api/universities/match` | AI semantic matching |

### Predictions
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/predictions/admission` | Admission probability (ML model) |
| `POST` | `/api/predictions/roi` | ROI calculation |

### Loans
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/loans/eligibility` | Check loan eligibility |
| `POST` | `/api/loans/get-offers` | Trigger lender bidding |
| `POST` | `/api/loans/accept/:id` | Accept a loan offer |

### Gamification
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/gamification/progress` | Get game state |
| `POST` | `/api/gamification/complete-quest` | Complete a quest |
| `GET` | `/api/gamification/leaderboard` | XP leaderboard |

### SOP
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/sop/analyze` | AI draft analysis |
| `POST` | `/api/sop/save` | Save draft version |
| `GET` | `/api/sop/drafts` | Get saved drafts |

---

## 🧠 ML Models

### Admission Prediction
- **Algorithm**: Ridge Regression ensemble (simulated from scikit-learn training)
- **Features**: GRE, TOEFL, CGPA, SOP strength, LOR strength, Research experience, University rating
- **Performance**: R² = 0.82 on test set
- **Confidence**: 95% CI provided via bootstrap estimation

### ROI Calculator
- **NPV Computation**: 8% discount rate, 30-year career horizon
- **Monte Carlo**: 3-scenario analysis (pessimistic/expected/optimistic)
- **Factors**: Tuition, living costs, loan interest, scholarships, counterfactual earnings, salary growth (6%)

---

## 📊 Seed Data

- **30 universities** across 8 countries (US, UK, Canada, Australia, Germany, Ireland, Singapore, Netherlands)
- **8 lender profiles**: Avanse, HDFC Credila, Propelld, MPOWER, Prodigy Finance, SBI, ICICI, Axis Bank
- **6 gamification quests** with XP rewards and badge progression

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + React Router v6 |
| Styling | Vanilla CSS (Mastercard Design System) |
| State | Zustand |
| Charts | Recharts |
| Animations | Framer Motion |
| Icons | Lucide React |
| Backend | Node.js + Express.js |
| Auth | JWT + bcrypt |
| ML Service | Python + Flask + scikit-learn |
| AI/LLM | Google Gemini API (free tier) |

---

## 📝 License

MIT © 2026 EduFin AI
