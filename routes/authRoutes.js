const express = require("express");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");

const router = express.Router();

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });
  if (!admin) return res.send("Invalid username or password");

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) return res.send("Invalid username or password");

  req.session.admin = admin;
  res.redirect("/dashboard.html");
});

router.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

module.exports = router;
