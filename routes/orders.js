const express = require("express");
const { db, all, run, get } = require("../config/sqlite");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

// Debug: Get all columns from orders table
router.get("/debug/all", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM orders");
        res.json({ count: result.rows.length, data: result.rows });
    } catch (err) {
        console.error("Debug Error:", err.message);
        res.status(500).json({ message: "Error", error: err.message });
    }
});

// Get all orders for user
router.get("/", authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;
        const result = await all(
            `SELECT o.id, p.name, p.price, o.quantity, o.created_at, o.shipping_address, o.shipping_city, o.shipping_zip, o.shipping_phone 
             FROM orders o 
             JOIN products p ON o.product_id = p.id 
             WHERE o.user_id = ? 
             ORDER BY o.created_at DESC`,
            [userId]
        );
        res.json(result);
    } catch (err) {
        console.error("Orders Query Error:", err.message);
        res.status(500).json({ message: "Error fetching orders", error: err.message });
    }
});

// Create new order
router.post("/", authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;
        const { product_id, quantity, shipping_address, shipping_city, shipping_zip, shipping_phone } = req.body;

        console.log("Order request received:", {
            userId,
            product_id,
            quantity,
            shipping_address,
            shipping_city,
            shipping_zip,
            shipping_phone,
        });

        if (!product_id || !quantity || !shipping_address || !shipping_city || !shipping_zip || !shipping_phone) {
            const missing = [];
            if (!product_id) missing.push("product_id");
            if (!quantity) missing.push("quantity");
            if (!shipping_address) missing.push("shipping_address");
            if (!shipping_city) missing.push("shipping_city");
            if (!shipping_zip) missing.push("shipping_zip");
            if (!shipping_phone) missing.push("shipping_phone");
            
            console.log("Missing fields:", missing);
            return res.status(400).json({ message: `Missing required fields: ${missing.join(", ")}` });
        }

        // Check if product exists
        const productCheck = await get("SELECT id FROM products WHERE id = ?", [product_id]);
        if (!productCheck) {
            console.log("Product not found:", product_id);
            return res.status(404).json({ message: `Product not found: ${product_id}` });
        }

        const result = await run(
            "INSERT INTO orders (user_id, product_id, quantity, shipping_address, shipping_city, shipping_zip, shipping_phone) VALUES (?, ?, ?, ?, ?, ?, ?)",
            [userId, product_id, quantity, shipping_address, shipping_city, shipping_zip, shipping_phone]
        );

        console.log("Order created successfully with id:", result.id);
        res.json({ message: "Order created successfully", order: { id: result.id } });
    } catch (err) {
        console.error("Create Order Error:", err.message);
        res.status(500).json({ message: "Error creating order", error: err.message });
    }
});

module.exports = router;