# 📚 Library Management System (React)

A Library Management System developed using **React.js** as part of a selection task.  
The application simulates real-world library operations with role-based access for Admin and User.

---

## 🚀 Features

### 🔐 Role-Based Login
- Admin and User login supported
- Admin → Full access (Maintenance, Reports, Transactions)
- User → Limited access (Reports and Transactions only)

---

### 🛠️ Maintenance Module (Admin Only)
- Add Membership
- Update Membership
- Add Book / Movie
- Update Book / Movie
- User Management

---

### 🔄 Transactions Module
- Check Book Availability
- Search Results
- Book Issue
- Return Book
- Fine Payment

---

### 📊 Reports Module
- Master List of Books
- Master List of Movies
- Master List of Memberships
- Active Issues
- Overdue Returns
- Pending Issue Requests

---

### 📈 Chart Section
- Displays system flowchart (as image)
- Accessible by both Admin and User

---

## 🧰 Tech Stack

- React.js
- React Router DOM
- JavaScript (ES6)
- HTML5
- CSS3

---

## ⚙️ How to Run

```bash
npm install
npm run dev


⚠️ Assumptions
All data is handled using dummy/static data (no backend integration)
Book names, member details, and other records are assumed for demonstration purposes
Validation is implemented at a basic level as per requirements
Fine calculation is simulated (not dynamically computed)
Chart is displayed as a static image (screenshot of flowchart)
No database is connected; system is UI-based only

📌 Notes
The project focuses on functionality and flow rather than advanced UI design
Designed to match the given flowchart and requirements of the assignment


