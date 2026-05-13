# 🏠 Nepal House Price Predictor

A modern, high-precision machine learning application designed to estimate real estate prices in Nepal. Built with a robust **Random Forest** model and a sleek, **human-centric React** interface.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Python](https://img.shields.io/badge/python-3.10+-green.svg)
![React](https://img.shields.io/badge/react-19-cyan.svg)
![FastAPI](https://img.shields.io/badge/fastapi-modern-white.svg)

## ✨ Features

- **🎯 High-Precision ML**: Utilizes a Random Forest Regressor trained on thousands of Nepalese house listings.
- **📊 Tabbed Intelligence**: Organised property input sections (Property Info, Room Layout, Amenities) for a seamless user experience.
- **🛡️ 70+ Amenities**: Support for deep feature analysis, including Earthquake Resistance, Water Supply, and Luxury features.
- **💰 Local Currency Support**: Results formatted in standard Nepalese units (Lakhs & Crores).
- **📱 Responsive Design**: Fully optimized for Desktop, Tablet, and Mobile.

## 🛠️ Tech Stack

### Backend
- **Python / FastAPI**: High-performance API server.
- **Scikit-Learn**: Machine learning core.
- **Pandas/Numpy**: Data processing.
- **Joblib**: Model serialization.

### Frontend
- **React 19 / Vite**: Modern UI library and build tool.
- **Framer Motion**: Smooth, professional animations.
- **Lucide React**: Clean iconography.
- **Vanilla CSS**: Custom "Human-Built" design system.

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+

### 1. Backend Setup
```bash
# Install dependencies
pip install -r requirements.txt

# Run the API
python main.py
```
The API will be available at `http://localhost:8000`.

### 2. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Run the dev server
npm run dev
```
## 📁 Project Structure

```text
├── data/               # CSV Datasets
├── frontend/           # React Application
│   ├── src/            # Components & Styles
│   └── dist/           # Production Build
├── models/             # Trained .joblib models
├── main.py             # FastAPI API Entry
└── requirements.txt    # Python Dependencies
```

## 📝 License
This project is for educational and analytical purposes.

---
Built with ❤️ for the Nepal Real Estate Market.
