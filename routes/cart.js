const express = require("express");
const { all, get, run } = require("../config/sqlite");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

// Get user's cart items
router.get("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const result = await all(
      `SELECT c.id, c.product_id, c.quantity, p.name, p.price, p.image_url 
       FROM cart c 
       JOIN products p ON c.product_id = p.id 
       WHERE c.user_id = ?`,
      [userId]
    );
    res.json(result || []);
  } catch (err) {
    console.error("Cart Error:", err.message);
    res.status(500).json({ message: "Error fetching cart", error: err.message });
  }
});

// Add item to cart
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { product_id, quantity } = req.body;

    if (!product_id || !quantity || quantity <= 0) {
      return res.status(400).json({ message: "Invalid product_id or quantity" });
    }

    // Check if product already in cart
    const existingItem = await get(
      "SELECT id, quantity FROM cart WHERE user_id = ? AND product_id = ?",
      [userId, product_id]
    );

    if (existingItem) {
      // Update quantity if already in cart
      const newQuantity = existingItem.quantity + quantity;
      await run(
        "UPDATE cart SET quantity = ? WHERE id = ?",
        [newQuantity, existingItem.id]
      );
      return res.json({ message: "Item quantity updated" });
    }

    // Add new item to cart
    await run(
      "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)",
      [userId, product_id, quantity]
    );
    res.json({ message: "Item added to cart" });
  } catch (err) {
    console.error("Add to Cart Error:", err.message);
    res.status(500).json({ message: "Error adding item to cart", error: err.message });
  }
});

// Update cart item quantity
router.put("/:cartId", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { cartId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ message: "Invalid quantity" });
    }

    await run(
      "UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?",
      [quantity, cartId, userId]
    );

    res.json({ message: "Item quantity updated" });
  } catch (err) {
    console.error("Update Cart Error:", err.message);
    res.status(500).json({ message: "Error updating cart item", error: err.message });
  }
});

// Remove item from cart
router.delete("/:cartId", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { cartId } = req.params;

    await run(
      "DELETE FROM cart WHERE id = ? AND user_id = ?",
      [cartId, userId]
    );

    res.json({ message: "Item removed from cart" });
  } catch (err) {
    console.error("Delete Cart Error:", err.message);
    res.status(500).json({ message: "Error removing cart item", error: err.message });
  }
});

// Clear entire cart
router.delete("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    await run("DELETE FROM cart WHERE user_id = ?", [userId]);

    res.json({ message: "Cart cleared" });
  } catch (err) {
    console.error("Clear Cart Error:", err.message);
    res.status(500).json({ message: "Error clearing cart", error: err.message });
  }
});

module.exports = router;
