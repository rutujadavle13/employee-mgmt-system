const express = require("express");
const Employee = require("../models/Employee");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/add", auth, async (req, res) => {
  await Employee.create(req.body);
  res.redirect("/dashboard.html");
});

router.get("/all", auth, async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

router.post("/update/:id", auth, async (req, res) => {
  await Employee.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/dashboard.html");
});

router.get("/delete/:id", auth, async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.redirect("/dashboard.html");
});

module.exports = router;
