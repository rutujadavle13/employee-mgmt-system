const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const bcrypt = require("bcryptjs");

const Admin = require("./models/Admin");
const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false,
  }),
);

app.use(express.static("public"));

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/ems")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// 🔑 AUTO CREATE ADMIN
async function createAdminIfNotExists() {
  const admin = await Admin.findOne({ username: "admin" });

  if (!admin) {
    const hashedPassword = await bcrypt.hash("admin123", 10);
    await Admin.create({
      username: "admin",
      password: hashedPassword,
    });
    console.log("Admin created → username: admin | password: admin123");
  }
}

createAdminIfNotExists();

// Routes
app.use("/auth", authRoutes);
app.use("/employees", employeeRoutes);

// Default route
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/login.html");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
