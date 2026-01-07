const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const SignupRoute = require("./routes/signup.route");
const LoginRoute = require("./routes/login.route");
const EditRoute = require("./routes/edit.route");

const app = express();
const PORT = process.env.PORT || 3001;

/* ================= CHECK ENV VARS ================= */
if (!process.env.MONGO_URI) {
  console.error("❌ Error: MONGO_URI is not defined in .env file.");
}
if (!process.env.JWT_SECRET) {
  console.error("❌ Error: JWT_SECRET is not defined in .env file.");
}

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ================= ROUTES ================= */
app.use("/api/signup", SignupRoute);
app.use("/api/login", LoginRoute);
app.use("/api/edit", EditRoute);

/* ================= TEST ROUTE ================= */
app.get("/", (req, res) => {
  res.send("✅ Backend server is running");
});

/* ================= START SERVER FIRST ================= */
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

/* ================= CONNECT DB (NON-BLOCKING) ================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) =>
    console.error("❌ MongoDB connection failed:", err.message)
  );
