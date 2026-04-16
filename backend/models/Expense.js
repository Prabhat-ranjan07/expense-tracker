const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    title: String,
    amount: Number,
    category: String,
  },
  { timestamps: true } // ✅ IMPORTANT
);

module.exports = mongoose.model("Expense", expenseSchema);