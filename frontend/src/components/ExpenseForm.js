import { useState, useEffect } from "react";
import axios from "axios";

function ExpenseForm({ fetchExpenses, editData, setEditData }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const user = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    if (editData) {
      setTitle(editData.title);
      setAmount(editData.amount);
      setCategory(editData.category);
    }
  }, [editData]);

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      if (editData) {
        // ✅ UPDATE
        await axios.put(
          `http://localhost:5000/api/expenses/${editData._id}`,
          { title, amount, category },
          {
            headers: {
              Authorization: `Bearer ${user?.token}`,
            },
          }
        );
        setEditData(null);
      } else {
        // ✅ CREATE
        await axios.post(
          "http://localhost:5000/api/expenses",
          { title, amount, category },
          {
            headers: {
              Authorization: `Bearer ${user?.token}`,
            },
          }
        );
      }

      setTitle("");
      setAmount("");
      setCategory("");
      fetchExpenses();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={submitHandler} className="bg-white p-4 shadow rounded mb-4">
      <input
        type="text"
        placeholder="Title"
        className="p-2 border mr-2 mb-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        className="p-2 border mr-2 mb-2"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select
        className="p-2 border mr-2 mb-2"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select Category</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
      </select>

      <button className="bg-primary text-white px-4 py-2 rounded">
        {editData ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default ExpenseForm;