const express = require("express");
const router = express.Router();

console.log("🚀 expenseRoutes.js is running");

const expenseController = require("../controllers/expenseController");
const protect = require("../middleware/authMiddleware");

// ✅ PUBLIC TEST ROUTE (NO TOKEN)
router.get("/test", (req, res) => {
  res.send("✅ Expense route working");
});

// ✅ PROTECTED ROUTES
router.post("/", protect, expenseController.addExpense);
router.get("/", protect, expenseController.getExpenses);
router.delete("/:id", protect, expenseController.deleteExpense);

// 🔥 NEW: UPDATE (EDIT) ROUTE
router.put("/:id", protect, expenseController.updateExpense);

module.exports = router;