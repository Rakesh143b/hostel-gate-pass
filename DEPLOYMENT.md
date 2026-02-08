
# 🚀 Deployment Guide

This guide will walk you through deploying your **Hostel Gatepass Management System**.

We will deploy:
1.  **Backend** + **Database** to [Render](https://render.com) (Free Tier)
2.  **Frontend** to [Vercel](https://vercel.com) (Free Tier)

---

## 1. Backend Deployment (Render)

### Prerequisites
- Push your backend code to a GitHub repository.
- Ensure your `package.json` has a start script: `"start": "node server.js"`

### Steps
1.  **Create a Render Account**: Go to [render.com](https://render.com) and sign up.
2.  **New Web Service**: Click "New +" -> "Web Service".
3.  **Connect GitHub**: Select the repository containing your backend code.
4.  **Configuration**:
    - **Name**: `hostel-gatepass-api` (or similar)
    - **Root Directory**: `backend` (Important! Since your backend is in a subfolder)
    - **Environment**: `Node`
    - **Build Command**: `npm install`
    - **Start Command**: `node server.js`
5.  **Environment Variables**: add the following:
    - `MONGO_URI`: Your MongoDB connection string (You can use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) for a free cloud database).
    - `JWT_SECRET`: A secure random string.
    - `NODE_ENV`: `production`
6.  **Deploy**: Click "Create Web Service". Wait for the deployment to finish.
7.  **Testing**: extensive testing is recommended. Verify the health check by visiting the URL provided by Render.

---

## 2. Frontend Deployment (Vercel)

### Prerequisites
- Push your frontend code to the same or a new GitHub repository.
- Update your frontend's API calls to point to your **Render Backend URL** instead of `localhost`.
    - Ideally, use an environment variable like `VITE_API_URL`.

### Steps
1.  **Create a Vercel Account**: Go to [vercel.com](https://vercel.com) and sign up.
2.  **Add New Project**: Click "Add New..." -> "Project".
3.  **Import Git Repository**: Select your repository.
4.  **Configure Project**:
    - **Root Directory**: Click "Edit" and select `frontend`.
    - **Framework Preset**: Vite
    - **Build Command**: `vite build` (Default)
    - **Output Directory**: `dist` (Default)
5.  **Environment Variables**:
    - Create a `.env` file in your frontend or add it in Vercel settings if you logic supports it.
    - **Important**: Your current code calculates API URLs relatively (e.g., `/api/...`). For production, you must update your `axios` or `fetch` calls to use the full backend URL (e.g., `https://hostel-gatepass-api.onrender.com/api/...`).
6.  **Deploy**: Click "Deploy".

---

## 3. Connecting Frontend to Backend

Since your frontend and backend are on different domains, you might verify CORS issues.
Update your backend `server.js` to allow requests from your Vercel frontend domain:

```javascript
app.use(cors({
    origin: 'https://your-vercel-app.vercel.app',
    credentials: true
}));
```

## 4. Database Setup (MongoDB Atlas)

1.  Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2.  Create a free cluster.
3.  Create a database user (username/password).
4.  Get the Connection String.
5.  Replace `<password>` with your user password.
6.  Use this string as `MONGO_URI` in your Render environment variables.
