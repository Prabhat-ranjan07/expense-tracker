const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

console.log("Server file loaded");

const authRoutes = require("./routes/authRoutes");
const expenseRoutes = require("./routes/expenseRoutes");

console.log(" Routes imported");

app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ❗ IMPORTANT: KEEP THIS LAST
const PORT = 5000;
app.get("/api/expenses/test", (req, res) => {
  res.send(" DIRECT ROUTE WORKING");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});