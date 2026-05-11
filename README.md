# 🏦 Digital Banking Frontend

A modern, responsive, and highly polished digital banking frontend web application. Built with **Angular 19**, **Tailwind CSS**, and designed with premium fintech UI/UX principles in mind. This application securely integrates with a Spring Boot backend, offering a seamless user experience for managing bank accounts, processing transactions, and monitoring banking history.

## ✨ Key Features

- **Secure Authentication:** Complete Login & Registration flows with JWT-based authentication and secure session management.
- **Modern Dashboard:** A visually stunning dashboard to get an immediate overview of active accounts and total balances.
- **Account Management:** Support for both **Saving** and **Current** accounts, each featuring distinct visual styling and easy-to-copy Account IDs.
- **Real-Time Transactions:** Perform Credit, Debit, and Transfer operations instantly with smooth animations and toast notifications.
- **Detailed History:** Comprehensive transaction history table with intuitive color-coded status badges and icons for different operation types.
- **User Profile:** A dedicated profile interface displaying banking summaries, total balances by account type, and security status.

## 📸 Screenshots

Here is a visual tour of the application. *(Add your image links below)*

### Welcome Page
*(The landing page showcasing the brand and inviting users to login or register)*
![Welcome Page](placeholder-welcome-page.png)

### Authentication
*(Clean, centered forms for user access)*
**Login Page**
![Login Page](placeholder-login-page.png)

**Register Page**
![Register Page](placeholder-register-page.png)

### Dashboard Overview
*(The main portal showing aggregate balances and beautiful gradient account cards)*
![Dashboard Page](placeholder-dashboard-page.png)

### Account Details & Operations
*(Detailed view of a specific account, transaction history, and the transaction action panel)*
![Account Page](placeholder-account-page.png)

### User Profile
*(A summary of the user's banking profile and overall statistics)*
![Profile Page](placeholder-profile-page.png)

---

## 🛠️ Technology Stack

- **Framework:** [Angular 19](https://angular.dev/) (Standalone Components, Signals)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide Angular](https://lucide.dev/guide/packages/lucide-angular)
- **Notifications:** [ngx-toastr](https://www.npmjs.com/package/ngx-toastr)
- **State Management:** Angular Signals
- **HTTP Client:** Angular `HttpClient` with JWT Interceptors

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **Angular CLI** (v19 or higher)

### Installation

1. Clone the repository and navigate to the frontend directory:
   ```bash
   cd digital-banking-frontend
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Ensure your Spring Boot backend is running and that your `environment.ts` is pointing to the correct API URL (default is usually `http://localhost:8080/api`).

### Running the Development Server

Run the following command to start the Angular development server:

```bash
ng serve
```

Navigate to `http://localhost:4200/` in your browser. The application will automatically reload if you change any of the source files.

## 💡 UI/UX Highlights
- Uses sleek glassmorphism and modern gradient overlays (e.g., `from-blue-600 to-indigo-800` for Saving Accounts).
- Micro-animations on hover to make elements feel responsive and alive.
- Beautiful, consistent typography and layout spacing.
