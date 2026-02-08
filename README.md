
# Hostel Gatepass Management System

A full-stack web application for managing hostel gatepasses. This system allows students to apply for gatepasses, wardens to approve or reject them, and watchmen to verify and log entry/exit times.

## 🚀 Features

- **Role-Based Access Control**: Separate dashboards for Students, Wardens, and Watchmen.
- **Student Module**: Apply for gatepass, view status, and history.
- **Warden Module**: View pending requests, approve/reject with remarks.
- **Watchman Module**: View approved passes, search students, log exit/entry times.
- **Security**: JWT Authentication and protected routes.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB

## 🔧 Prerequisites

Before running this project, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v16+)
- [MongoDB](https://www.mongodb.com/try/download/community) (Local or Atlas)

## 📦 Installation & Setup

### 1. Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure Environment Variables:
    - The `.env` file is already created. Ensure `MONGO_URI` is correct.
4.  Start the Server:
    ```bash
    npm run dev
    ```
    Server will run on `http://localhost:5000`

### 2. Frontend Setup

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the Development Server:
    ```bash
    npm run dev
    ```
    Frontend will run on `http://localhost:5173` (or similar)

## 📝 Usage Guide

1.  **Register a Student**: Go to `/register` and create a student account.
2.  **Login**: Use the credentials to log in.
3.  **Apply (Student)**: Fill the form to apply for a gatepass.
4.  **Approve (Warden)**:
    - You need to manually create a Warden in the DB or register as one (if allowed).
    - Login as Warden to see pending requests.
5.  **Verify (Watchman)**:
    - Login as Watchman.
    - Search for the student and mark "Exit" or "Entry".

## 📂 Project Structure

```
/backend
    /controllers    # Logic for Auth and Gatepass
    /models         # Mongoose Models (User, Gatepass)
    /routes         # API Routes
    /middleware     # Auth Middleware
    server.js       # Entry point

/frontend
    /src
        /components # Reusable components (Navbar)
        /context    # Auth Context
        /pages      # Dashboards & Auth Pages
```
