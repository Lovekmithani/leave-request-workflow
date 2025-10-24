# 🧱 Clean Architecture Express TypeScript Project

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)

---

## 📘 Overview
This project is built using **Express.js** with **TypeScript**, following the principles of **Clean Architecture**.

I chose **Express** because it provides full flexibility to design and organize your application architecture as you prefer.  
TypeScript is used to ensure type safety and maintain high code quality.

The goal was to implement a clean and modular structure — I followed the Clean Architecture approach but made some personal improvements to better fit my style and preferences.

---

## 🏗️ Architecture Overview

### **Controller Layer**
- Contains all the application routes.
- Handles HTTP requests and responses.
- Passes data to the service layer for business logic execution.

### **Service Layer**
- Contains only the **business logic** of the system.
- Communicates with the repository layer for data access.

### **Repository Layer**
- Responsible for all **database interactions**.
- Abstracts the data access logic and returns the results to the service layer.

### **Application Layer**
- Connects the **business** and **domain** layers.
- Returns final processed responses to the controller.

---

## 🔐 Authentication & Authorization
- Implemented a **custom authentication** and **authorization** mechanism.  
- Used **CryptoJS** for token **encryption** and **decryption**.  
- Added a **`role` middleware** for role-based access control.

---

## ⚙️ Design Choices
While implementing Clean Architecture, I intentionally **broke the Dependency Inversion Principle (DIP)** in the application layer — but still followed **Dependency Injection (DI)**.

> This was a conscious trade-off made due to limited time while keeping the project functional and clean.

---

## 📂 Folder Structure
src/
├── controllers/ # Handles routing and incoming requests
├── services/ # Business logic
├── repositories/ # Database queries and data handling
├── application/ # Application-level logic and flow coordination
└── index.ts # Entry point
