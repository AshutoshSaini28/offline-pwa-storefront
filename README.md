# 🛍️ Offline PWA Storefront

> A full-stack Progressive Web App (PWA) e-commerce prototype that works seamlessly **online and offline** — built using **React (Vite)**, **Node.js**, **Express**, and **MongoDB**.

![Project Banner](https://via.placeholder.com/900x300.png?text=Offline+PWA+Storefront)

---

## 🚀 Project Overview
The **Offline PWA Storefront** is a modern web application designed to simulate an online shopping experience with offline capabilities.  
Users can browse products, add items to their cart, and continue shopping even when they lose internet connectivity — all powered by **service workers** and **IndexedDB caching**.

This project demonstrates how to create resilient web apps that provide an app-like experience using **Progressive Web App (PWA)** principles.

---

## ⚙️ Tech Stack

### 🌐 Frontend
- **React (Vite)**
- **Tailwind CSS**
- **Vite Plugin PWA**
- **Axios**

### 🖥️ Backend
- **Node.js**
- **Express.js**
- **MongoDB (Mongoose)**

### 🧠 Others
- **dotenv** for environment management  
- **Workbox** for service worker caching  
- **CORS & Nodemon** for development  

---

## 🧩 Features
✅ Offline shopping cart (add/remove products without internet)  
✅ Product list dynamically fetched from MongoDB  
✅ Responsive, clean UI using Tailwind CSS  
✅ Service workers handle caching for offline mode  
✅ REST API backend built with Express  
✅ PWA manifest & icons for installable experience  

---

## 🗂️ Project Structure

```
offline-pwa-storefront/
│
├── backend/
│   ├── src/
│   │   ├── server.js          # Express server
│   │   ├── db.js              # MongoDB connection
│   │   ├── models/Product.js  # Mongoose schema
│   │   ├── routes/products.js # Product routes
│   │   └── seed.js            # Seed database with products
│   └── .env                   # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # Main React App
│   │   ├── index.css          # Tailwind styles
│   │   └── context/CartContext.jsx
│   ├── vite.config.js         # Vite + PWA setup
│   └── public/
│       ├── pwa-192x192.png
│       ├── pwa-512x512.png
│       └── manifest.json
│
└── README.md
```

---

## ⚡ How to Run the Project Locally

### 1️⃣ Clone the repository
```bash
git clone https://github.com/AshutoshSaini28/offline-pwa-storefront.git
cd offline-pwa-storefront
```

### 2️⃣ Setup the backend
```bash
cd backend
npm install
```
Create a `.env` file:
```
MONGO_URI=your_mongodb_connection_string
PORT=4000
```
Then start the server:
```bash
npm run dev
```

### 3️⃣ Setup the frontend
```bash
cd ../frontend
npm install
npm run dev
```

Now visit 👉 **http://localhost:5173**

---

## 📸 Screenshots

**🛒 Homepage**
![Homepage Screenshot](https://via.placeholder.com/800x400.png?text=Storefront+Home)

**📶 Offline Mode**
![Offline Mode Screenshot](https://via.placeholder.com/800x400.png?text=Offline+Mode)

---

## 🧠 Learning Outcomes
- Gained hands-on experience building **full-stack PWAs**
- Learned how to handle **offline-first strategies** using Workbox
- Understood **RESTful API design** and **MongoDB integration**
- Practiced deployment-ready **frontend-backend integration**

---

## 💡 Future Enhancements
- 🧾 User authentication (Login/Signup)  
- 💳 Payment gateway integration  
- 📱 Enhanced mobile UI/UX  
- 🧠 AI-powered product recommendations  

---

## 🏆 Author
**👨‍💻 Ashutosh Saini**  
B.Tech Student | Web Developer | AI/ML Enthusiast  
📧 [ashutoshsaini360@gmail.com](mailto:ashutoshsaini360@gmail.com)  
🌐 [GitHub: AshutoshSaini28](https://github.com/AshutoshSaini28)
