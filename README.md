# 💸 FinDash – Finance Dashboard UI

A clean and interactive **Finance Dashboard** built using React and Tailwind CSS.
This project allows users to track financial activity, explore transactions, and gain useful insights through a simple and intuitive interface.

---



## 📌 Features

### 📊 Dashboard Overview

* Summary cards for **Total Balance, Income, and Expenses**
* Visual representation using:

  * 📈 Balance Trend (Line Chart)
  * 🥧 Spending Breakdown (Pie Chart)

---

### 💳 Transactions Management

* View all transactions with:

  * Date
  * Category
  * Amount
  * Type (Income / Expense)
* Features:

  * 🔍 Search by category
  * 🔽 Filter by type
  * ➕ Add transaction (Admin only)
  * ✏️ Edit transaction (Admin only)
  * 🗑️ Delete transaction (Admin only)

---

### 🔐 Role-Based UI (Frontend Simulation)

* **Viewer**

  * Can only view data
* **Admin**

  * Can add, edit, and delete transactions

---

### 📊 Insights Section

* Automatically generated insights based on transactions:

  * 💰 Net Balance
  * 📉 Income vs Expenses
  * 🏆 Top Spending Category
  * 💡 Smart suggestion for saving

---

### 🎨 UI & UX

* Clean and modern dark theme
* Fully responsive layout
* Smooth navigation with sidebar scrolling
* Handles empty states gracefully

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS
* **Icons:** Lucide React
* **Charts:** Recharts
* **State Management:** React Hooks (useState, useEffect)

---




---

## 🧠 Approach

* Designed a modular component-based architecture
* Used React state to manage:

  * Transactions data
  * Filters and search
  * Role switching
* Passed transaction data to Insights for dynamic calculations
* Focused on **clean UI + simple logic + good UX**

---

## ✨ Assumptions

* Data is handled on frontend (no backend integration)
* Role-based access is simulated for demonstration
* Charts use mock/static data

---

## 🚀 Future Improvements

* Local Storage / Database integration
* Export transactions (CSV/JSON)
* Advanced filtering (date range, category)
* Authentication system
* Animations for enhanced UX

---

## 👩‍💻 Author

**Namita Jadhav**
Frontend Developer Intern Applicant

---

## 📌 Note

This project was created as part of an assignment to demonstrate frontend development skills including UI design, component structuring, and state management.

---
