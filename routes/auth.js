const express = require("express");
const { db, get, run, all } = require("../config/sqlite");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const router = express.Router();

router.post("/signup", async (req, res) => {
  const { user, mail, password, location = "", num = "" } = req.body;
  if (!user || !mail || !password) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    // check existing email
    const exists = await get("SELECT id FROM users WHERE email = ?", [mail.trim()]);
    if (exists) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const result = await run(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [user.trim(), mail.trim(), hashed]
    );

    const payload = { id: result.id };
    const token = jwt.sign(payload, "SECRET_KEY");
    res.json({ message: "SIGNUP OK", token, user: { id: result.id, name: user, email: mail } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  const { mail, password } = req.body;
  if (!mail || !password) return res.status(400).json({ message: "Missing fields" });

  try {
    const user = await get("SELECT id, name, email, password FROM users WHERE email = ?", [mail.trim()]);
    
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id }, "SECRET_KEY");
    delete user.password;
    res.json({ message: "LOGIN OK", token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;