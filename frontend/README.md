# ReactJS Project

This project is a simple React application built with **Vite** and styled using **Tailwind CSS**.  
The main focus of this setup is on clean **architecture** — keeping the UI and logic separate while maintaining a scalable structure.

---

## 🚀 Tech Stack
- **React.js** — Frontend library for building UI components  
- **React Router DOM** — For page routing and navigation  
- **Tailwind CSS** — For utility-first styling  
- **Axios** — For handling API requests  
- **Vite** — For fast bundling and development  

---

## 🧱 Project Structure

src/
├── components/
│ └── Navbar.jsx # Simple top navigation bar
│
├── hooks/
│ ├── useAxios.js # Custom hook for API requests
│ └── useLogin.js # Example page-specific hook (handles login API)
│
├── pages/
│ ├── Login.jsx # Login form using custom Axios hook
│ ├── DateForm.jsx # Form for start/end date input
│ └── Home.jsx # Example landing page
│
├── App.jsx # Application routes and layout
└── main.jsx # Vite entry file
- Each page (e.g., `/login`, `/dates`, `/home`) is a separate component for clarity.


---

## 🧩 Key Highlights

### 🧭 Routing
- Implemented using **React Router DOM**.
- The `Navbar` provides navigation across pages.

### ⚙️ Custom Axios Hook
- Created a **reusable custom hook (`useAxios.js`)** for all API calls.
- Each page has its **own dedicated hook** (e.g., `useLogin.js`) to isolate API logic from UI.
- This separation ensures a cleaner architecture and easier testing.

### 🎨 UI/UX
- All styling is handled via **Tailwind CSS** for faster design iteration.
- Focused on simplicity and consistent color themes.

---

## 🧠 Architecture Overview

This project was developed under **limited time**, with emphasis placed on:
- Structuring a **scalable folder layout**
- Separating **business logic** from **presentation**
- Ensuring **reusable components and hooks**
- Following a **clean architecture pattern**

> The goal was to demonstrate maintainability and modularity rather than full feature implementation.

---

## ⚡ Getting Started

npm install

npm run dev

http://localhost:5173
