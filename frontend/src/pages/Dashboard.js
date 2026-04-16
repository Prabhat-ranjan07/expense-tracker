import { useEffect, useState } from "react";
import axios from "axios";
import ExpenseForm from "../components/ExpenseForm";
import Navbar from "../components/Navbar";
import ExpenseChart from "../components/ExpenseChart";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [editData, setEditData] = useState(null);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("userInfo"));

  const fetchExpenses = async () => {
    const { data } = await axios.get(
      "http://localhost:5000/api/expenses",
      {
        headers: {
          Authorization: `Bearer ${user?.token}`,
        },
      }
    );
    setExpenses(data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const deleteExpense = async (id) => {
    await axios.delete(`http://localhost:5000/api/expenses/${id}`, {
      headers: {
        Authorization: `Bearer ${user?.token}`,
      },
    });
    fetchExpenses();
  };

  const total = expenses.reduce((acc, item) => acc + item.amount, 0);

  // ✅ FILTER + SEARCH
  const filteredExpenses = expenses.filter((e) => {
    return (
      (!filter || e.category === filter) &&
      e.title.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="bg-gradient-to-br from-purple-100 to-white min-h-screen">
      <Navbar />

      <div className="p-6">
        {/* Total */}
        <div className="bg-primary text-white p-4 rounded shadow mb-4">
          <h2>Total Expenses</h2>
          <p className="text-2xl font-bold">₹{total}</p>
        </div>

        {/* Form */}
        <ExpenseForm
          fetchExpenses={fetchExpenses}
          editData={editData}
          setEditData={setEditData}
        />

        {/* 🔍 SEARCH + FILTER */}
        <div className="flex gap-4 mb-4">
          <input
            type="text"
            placeholder="Search..."
            className="p-2 border w-full"
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="p-2 border"
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">All</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
          </select>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* LIST */}
          <div className="flex-1">
            {filteredExpenses.map((exp) => (
              <div
                key={exp._id}
                className="bg-white p-4 mb-2 shadow rounded flex justify-between"
              >
                <div>
                  <h3 className="font-bold">{exp.title}</h3>

                  <p className="text-xs bg-purple-100 text-primary px-2 py-1 rounded inline-block">
                    {exp.category}
                  </p>

                  <p className="text-xs text-gray-400">
                    {new Date(exp.createdAt).toLocaleDateString()}
                  </p>

                  <p>₹{exp.amount}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setEditData(exp)}
                    className="text-blue-500"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteExpense(exp._id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* CHART */}
          <ExpenseChart expenses={expenses} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;