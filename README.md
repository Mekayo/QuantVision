# 📈 QuantVision 3.6: Institutional Market Intelligence

**QuantVision** is an institutional-grade stock forecasting and analysis platform. It leverages advanced statistical models (ARIMA) and machine learning (Isolation Forest) to provide predictive trajectories and anomaly detection for global financial instruments.

![QuantVision Preview](https://images.unsplash.com/photo-1611974717482-4800b6f932fd?q=80&w=2000&auto=format&fit=crop)

## ✨ Premium Features

- **🚀 Omega Landing Page**: A state-of-the-art public interface with brand integration (Apple, Microsoft, Shopify) and an interactive dashboard preview.
- **📊 Algorithmic Forecasting**: Automated **Auto-ARIMA** processing to project 30-day price trajectories with calculated confidence intervals.
- **🛡️ Anomaly Guard**: Real-time volatility and pattern surveillance using **Isolation Forest** algorithms.
- **💼 Asset Surveillance (Portfolio)**: Personalized monitoring terminal for tracking watchlist performance and market sentiment.
- **📄 AI Artifact Generator**: Institutional-grade report engine producing professional **PDF** and **DOCX** analysis exports.
- **👤 Authenticated Entity Portal**: Secure JWT-based user profiles with membership metadata and activity indices.

## 🛠️ Technology Stack

### Backend (Intelligence Engine)
- **FastAPI**: High-performance asynchronous API framework.
- **MongoDB**: NoSQL database for flexible user data and watchlist persistence.
- **yfinance**: Global exchange data aggregation.
- **pmdarima & scikit-learn**: Advanced statistical forecasting and anomaly detection pipelines.
- **ReportLab & Python-docx**: Document generation engines for PDF and DOCX exports.

### Frontend (Application Layer)
- **Next.js 15 (Turbopack)**: React framework with optimized server-side rendering.
- **Tailwind CSS**: Utility-first CSS for the premium, glassmorphic design system.
- **Framer Motion**: High-fidelity micro-animations and transitions.
- **Lucide Icons**: Consistent, minimalist iconography for financial data.
- **Chart.js**: Dynamic, responsive data visualizations.

## 🚀 Setup & Execution

### Prerequisites
- Python 3.9+
- Node.js 18+
- MongoDB Compass (Running on `localhost:27017`)

### 1. Backend Synchronization
```bash
cd backend
# Create and activate virtual environment
python -m venv venv
./venv/Scripts/activate # Windows

# Install dependencies
pip install -r requirements.txt

# Launch API
uvicorn app.main:app --reload
```

### 2. Frontend Launch
```bash
cd frontend/dashboard
# Install optimized dependencies
npm install

# Start development server
npm run dev
```
Navigate to `http://localhost:3000` to establishment terminal access.

## 🔐 Security Protocols
- **JWT (JSON Web Tokens)**: Secure stateless authentication flow.
- **Bcrypt**: Adaptive hashing for password protection.
- **CORS Policy**: Configures safe cross-origin resource sharing between UI and API.

---
*© 2026 QuantVision Systems. Optimized for Institutional Intelligence.*
