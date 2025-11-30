# CookingApp – Recipe & Cooking Courses Platform

CookingApp is a full‑stack educational and culinary web platform designed to manage recipes, cooking courses, user accounts, and attendance tracking.  
The project combines a **Java backend** with a **TypeScript/JavaScript frontend**, following clean architecture principles and a modular structure that allows scalable feature growth.

---

## ✨ Main Features

### 🔐 Role-Based Access System
CookingApp includes three different user roles, each with its own permissions:
- **User:** can view and create recipes; cannot access cooking courses.
- **Student:** can view/create recipes and access both online and in‑person cooking courses.
- **Admin:** full access, including the ability to create and manage cooking courses.

### 📚 Recipe Management
- Create, browse, and search recipes  
- Structured recipe objects including ingredients, preparation steps, and metadata  
- Designed for future enhancements such as categories, ratings, and favorites  

### 🍳 Cooking Courses (Online & In‑Person)
- Students can access all available cooking courses  
- Admins can create and manage courses  
- Courses may include multiple sessions or classes  

### 📩 Email Verification System
User registration includes secure identity validation through a **unique verification code** sent via email.

### 🎟️ QR‑Based Attendance System
For in‑person classes, each session generates a **unique QR code**.  
Students scan the code to register attendance, ensuring a reliable and tamper‑proof presence system.

---

## 🧰 Tech Stack

### Backend
- **Java**
- Object‑Oriented Programming (OOP)
- Modular domain and service layers

### Frontend
- **TypeScript / JavaScript**
- Component‑based UI logic

### General
- Email verification workflow  
- QR generation and scanning logic  
- Expandable, clean architecture  

---

## 🏗️ Architecture Overview

CookingApp is structured into two main modules:

### 1. Backend (`backen-appcocina-main/`)
- Implements the domain model for recipes, users, courses, and attendance  
- Contains business logic for permissions, recipe handling, and course management  
- Designed for extension with REST APIs or a persistent database  

### 2. Frontend (`DesarrolloAps1-main/`)
- UI logic built with TypeScript/JavaScript  
- Views/pages for login, recipe creation, browsing, courses, and QR attendance  
- Can integrate with backend services or work with mock data during development  

---

## 📂 Project Structure (High-Level)

```
CookingApp/
├─ backen-appcocina-main/       # Java backend
│  ├─ src/                      # Domain entities, services, logic
│  └─ ...
├─ DesarrolloAps1-main/         # Frontend (TypeScript / JavaScript)
│  ├─ src/                      # UI components, views, interaction logic
│  └─ ...
└─ README.md                    # Documentation
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/MZucche/CookingApp.git
cd CookingApp
```

### 2. Run Backend (Java)
- Open `backen-appcocina-main` in IntelliJ, Eclipse, or NetBeans  
- Ensure JDK is installed  
- Locate and run the class containing the `main` method  

### 3. Run Frontend (TypeScript / JavaScript)
- Open `DesarrolloAps1-main` with your frontend environment  
- If a package manager config exists:
```bash
npm install
npm start
```
- Otherwise, open the main HTML file directly in your browser  

---

## 🧪 Educational Objectives

This project was developed to practice:
- Full‑stack development workflows  
- Java OOP and layered architecture  
- TypeScript/JavaScript UI development  
- Real‑world scenarios: email validation, role management, QR attendance  

---

## 📚 Project Type

Educational full‑stack project demonstrating:
- Recipe management  
- Cooking course systems  
- Attendance tracking  
- Scalable and modular architecture  

Future improvements may include:
- Recipe categories and ratings  
- Student progress tracking  
- REST API layer  
- Database integration  
- Modern UI framework (React/Angular/Vue)

---

## 📜 License
This project is released under the **MIT License**.
