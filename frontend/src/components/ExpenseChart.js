import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

function ExpenseChart({ expenses }) {
  // 🟣 Pie chart (category)
  const pieData = {
    labels: expenses.map((e) => e.category || "Other"),
    datasets: [
      {
        data: expenses.map((e) => e.amount),
        backgroundColor: [
          "#7c3aed",
          "#22c55e",
          "#f59e0b",
          "#ef4444",
          "#3b82f6",
        ],
      },
    ],
  };

  // 📊 Monthly chart
  const monthly = {};

  expenses.forEach((e) => {
    const month = new Date(e.createdAt).toLocaleString("default", {
      month: "short",
    });

    monthly[month] = (monthly[month] || 0) + e.amount;
  });

  const barData = {
    labels: Object.keys(monthly),
    datasets: [
      {
        label: "Monthly Expenses",
        data: Object.values(monthly),
      },
    ],
  };

 return (
  <div className="w-full md:w-1/3 space-y-4">
    {/* Pie */}
    <div className="bg-white p-4 shadow rounded h-[280px] flex flex-col items-center justify-center">
      <h2 className="text-sm font-bold text-primary mb-2">
        Category Breakdown
      </h2>

      <div className="w-[200px] h-[200px]">
        <Pie
          data={pieData}
          options={{
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "bottom",
              },
            },
          }}
        />
      </div>
    </div>

    {/* Bar */}
    <div className="bg-white p-4 shadow rounded h-[280px]">
      <h2 className="text-sm font-bold text-primary mb-2">
        Monthly Expenses
      </h2>
      <Bar
        data={barData}
        options={{
          maintainAspectRatio: false,
        }}
      />
    </div>
  </div>
);
}

export default ExpenseChart;