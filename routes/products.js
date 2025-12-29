const express = require("express");
const { db, all } = require("../config/sqlite");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const products = await all("SELECT * FROM products");
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
