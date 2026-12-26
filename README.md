# 🍽️ FoodLoop

FoodLoop is a web-based platform designed to reduce food waste by connecting **food donors**, **volunteers**, and **receivers** in real time.  
The platform enables users to list surplus food, discover nearby food donations on an interactive map, and coordinate pickups efficiently.

---

## 🚀 Features

- 🔐 **Authentication**
  - Secure login & signup using Auth0
  - Role-based access (Donor / Volunteer)

- 🗺️ **Interactive Map**
  - Live map powered by OpenStreetMap (Leaflet)
  - Displays food locations with markers
  - Click a listing to zoom to its exact location

- 📦 **Food Listings**
  - View nearby available & claimed food
  - Real-time status indicators

- 🤝 **Community Driven**
  - Connects restaurants, NGOs, volunteers, and individuals
  - Encourages sustainable food redistribution

- 🎨 **Modern UI**
  - Built with React + TypeScript
  - Clean, responsive design using Tailwind CSS

---

## 🛠️ Tech Stack

- **Frontend:** React + TypeScript
- **Routing:** React Router DOM
- **Authentication:** Auth0
- **Maps:** React Leaflet + OpenStreetMap
- **Icons:** Lucide React
- **Styling:** Tailwind CSS
- **Build Tool:** Vite

---

## 📁 Project Structure

```
foodloop/
├── index.html        # HTML entry
├── index.tsx         # React entry
├── App.tsx           # App shell and routes
├── src/
│   ├── components/   # Header, footer, listing form and cards, stats
│   └── pages/        # Home, Listings, Map, Tasks, Messages, Analytics
├── public/           # Static files and redirects
└── dist/             # Production build
```

---

## ⚙️ Installation & Setup

```bash
git clone https://github.com/jsatyam721-collab/foodloop.git
cd foodloop
npm install
npm run dev
```
