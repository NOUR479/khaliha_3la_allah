# 🌍 Tunisia Explorer --- Smart Tourism & AR Experience

Welcome to **Tunisia Explorer**, a next-generation smart tourism
application designed to transform how travelers explore Tunisia 🇹🇳.

The platform combines **AI-powered itinerary planning**, **Augmented
Reality (AR) exploration**, and a **modern immersive UI** to deliver a
personalized, interactive, and premium travel experience.

------------------------------------------------------------------------

## ✨ Core Features

### 🤖 Smart Itinerary Planner

-   Generates personalized day-by-day travel plans\
-   Adapts to:
    -   Budget (Low / Medium / High)
    -   Preferred region
    -   Trip duration\
-   AI-powered recommendations using Google Gemini

------------------------------------------------------------------------

### 📱 AR Viewfinder (Glassmorphism UI)

-   Live camera overlay experience\
-   Floating interactive POI cards\
-   Immersive glassmorphism design\
-   Smooth animations powered by Framer Motion

------------------------------------------------------------------------

### 🎮 Gamified Discovery

-   Unlock hidden facts & historical insights\
-   Discover local offers\
-   Interactive tourism exploration

------------------------------------------------------------------------

### 🗺️ Seamless Navigation

-   One-click redirection to Google Maps\
-   Real-time navigation to selected destinations

------------------------------------------------------------------------

### 🛡️ Offline / Fallback Mode

If the database is unavailable: - Automatically switches to in-memory
mock data\
- Ensures zero downtime during demos or presentations

Perfect for hackathons and jury presentations.

------------------------------------------------------------------------

## 🛠️ Tech Stack

### Frontend

-   React 18\
-   Vite\
-   Tailwind CSS\
-   Framer Motion\
-   Lucide React

### Backend

-   Node.js\
-   Express.js\
-   TypeScript (tsx runtime)

### Database

-   MySQL / MariaDB\
-   mysql2 driver

### AI Integration

-   Google Gemini API (`@google/genai`)\
-   Intelligent route and travel planning

------------------------------------------------------------------------

## 🚀 Getting Started

### ✅ Prerequisites

-   Node.js (v20 LTS recommended)\
-   XAMPP / WAMP / Laragon (for local MySQL)\
-   Visual Studio Code

------------------------------------------------------------------------

## 1️⃣ Database Setup

1.  Start MySQL via XAMPP/WAMP.\
2.  Open: http://localhost/phpmyadmin\
3.  Create a new database: `tourism_db`\
    Collation: `utf8mb4_general_ci`

⚠️ Tables are auto-created on first run.

------------------------------------------------------------------------

## 2️⃣ Installation

``` bash
npm install
```

------------------------------------------------------------------------

## 3️⃣ Environment Variables

Create a file named exactly `.env` at the root of the project:

    DATABASE_URL=mysql://root:@127.0.0.1:3306/tourism_db
    GEMINI_API_KEY=your_gemini_api_key_here

⚠️ No quotes. No extra spaces.

------------------------------------------------------------------------

## 4️⃣ Run the Application

``` bash
npm run dev
```

The application will run at:

http://localhost:3000

------------------------------------------------------------------------

## 📱 Testing AR on Mobile

1.  Connect phone & computer to same Wi-Fi\
2.  Find your local IP using `ipconfig`\
3.  Access via: http://192.168.X.X:3000

------------------------------------------------------------------------

## 🎨 UI / UX Philosophy

-   Glassmorphism effects\
-   Smooth physics-based animations\
-   Clean typography\
-   High-resolution imagery\
-   Interactive floating elements

Goal: Deliver an immersive digital tourism experience.

------------------------------------------------------------------------

## 🧠 Future Improvements

-   Real-time transport pricing integration\
-   Government tourism API integration\
-   AR landmark recognition\
-   AI chatbot travel assistant\
-   Multi-language support\
-   Analytics dashboard

------------------------------------------------------------------------

## 🏆 Project Vision

Tunisia Explorer aims to:

-   Digitize tourism experiences\
-   Promote regional discovery\
-   Support smart city initiatives\
-   Enhance traveler engagement\
-   Position Tunisia as a tech-driven tourism destination

------------------------------------------------------------------------

### 🇹🇳 Built for the Future of Tourism in Tunisia
