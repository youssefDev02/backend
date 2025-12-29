# E-Commerce Website - Local Setup Guide (No Docker)

## Prerequisites

Before starting, make sure you have installed:
1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **PostgreSQL** (v12 or higher) - [Download here](https://www.postgresql.org/download/)

## Setup Steps

### Step 1: Set Up PostgreSQL Database

1. **Start PostgreSQL** (if not already running)
   - Windows: PostgreSQL should start automatically as a service
   - Or manually start it via Services or PostgreSQL bin folder

2. **Create Database & User**
   
   Open PostgreSQL Command Line (`psql`) and run:
   ```sql
   CREATE USER user123 WITH PASSWORD 'password123';
   CREATE DATABASE db123 OWNER user123;
   GRANT ALL PRIVILEGES ON DATABASE db123 TO user123;
   ```

3. **Verify Connection**
   - The backend is configured to connect to: `localhost:5432` with user `user123` and password `password123`

### Step 2: Install Backend Dependencies

```bash
cd c:\Users\GIGABYTE\Desktop\WebDev\e-commerce
npm install
```

### Step 3: Seed the Database with Products

This creates 20 sample products for testing:

```bash
node seed.js
```

You should see: ✅ Successfully seeded 20 products!

### Step 4: Start the Backend Server

```bash
npm start
```

Or:

```bash
node src/server.js
```

You should see: `Server running on port 8000`

**Keep this terminal open!**

### Step 5: Install Frontend Dependencies

Open a **new terminal** and run:

```bash
cd c:\Users\GIGABYTE\Desktop\WebDev\e-commerce\frontend
npm install
```

### Step 6: Start the Frontend Development Server

```bash
npm run dev
```

You should see: `Local: http://localhost:5173/` (or similar)

### Step 7: Access Your Website

Open your browser and go to: **http://localhost:5173**

## Running the Website

To run the website from scratch:

**Terminal 1 - Backend:**
```bash
cd c:\Users\GIGABYTE\Desktop\WebDev\e-commerce
npm start
```

**Terminal 2 - Frontend:**
```bash
cd c:\Users\GIGABYTE\Desktop\WebDev\e-commerce\frontend
npm run dev
```

Then open: http://localhost:5173

## Building for Production

To build the frontend for publishing:

```bash
cd c:\Users\GIGABYTE\Desktop\WebDev\e-commerce\frontend
npm run build
```

This creates a `dist` folder with optimized production files.

## Database Credentials

- **Host:** localhost
- **Port:** 5432
- **User:** user123
- **Password:** password123
- **Database:** db123

## Troubleshooting

### "Cannot connect to database"
- Make sure PostgreSQL is running
- Verify database and user exist (run the SQL commands in Step 1)

### "Port 8000 already in use"
- Kill the process: `netstat -ano | findstr :8000`
- Or change port in `src/app.js`

### "Port 5173 already in use"
- Vite will use the next available port automatically

### Frontend can't reach backend
- Make sure backend is running on port 8000
- Check that axios is configured to use `http://localhost:8000/api`

## Features Available

✅ Browse 20+ products
✅ Search and filter products
✅ Add products to cart
✅ Checkout with shipping info
✅ User authentication (Login/Signup)
✅ View order history
✅ User profile management

Enjoy! 🎉
