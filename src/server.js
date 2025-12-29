const express = require('express');
const cors = require("cors");

const app = express();
const port =  process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

// simple request logger for debugging
app.use((req, res, next) => {
  console.log(new Date().toISOString(), req.method, req.originalUrl);
  next();
});

// Routes
const userRoutes = require("../routes/users.js");
app.use("/api/users", userRoutes);

const productRoutes = require("../routes/products.js");
app.use("/api/products", productRoutes);

const orderRoutes = require("../routes/orders.js");
app.use("/api/orders", orderRoutes);

const cartRoutes = require("../routes/cart.js");
app.use("/api/cart", cartRoutes);

// Auth routes (signup / login)
const authRoutes = require("../routes/auth.js");
app.use("/api/auth", authRoutes);

// Root
app.get('/', (req, res) => {
    res.send('Server is running');
});

// Checking DB connection
const { db } = require("../config/sqlite");
console.log("✅ SQLite database loaded successfully");

// Start server
app.listen(port, () => {
    console.log(`---------------------------------------------`);
    console.log(`Server is running on http://localhost:${port}`);
    console.log(`✅ Database: SQLite (ecommerce.db)`);
    console.log(`---------------------------------------------`);
});