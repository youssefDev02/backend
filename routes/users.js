const express = require("express");
const { get, run } = require("../config/sqlite");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

// Get user profile
router.get("/me", authMiddleware, async (req, res) => {
    try {
        const { id } = req.user;
        const user = await get('SELECT id, name, email FROM users WHERE id = ?', [id]);
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: "Error fetching profile" });
    }
});

// Update profile
router.put("/me", authMiddleware, async (req, res) => {
    try {
        const { id } = req.user;
        const { user, email } = req.body;

        await run(
            'UPDATE users SET name=?, email=? WHERE id=?',
            [user || "", email || "", id]
        );

        const updated = await get('SELECT id, name, email FROM users WHERE id = ?', [id]);
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: "Error updating profile" });
    }
});

module.exports = router;