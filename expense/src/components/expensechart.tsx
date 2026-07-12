import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import "./expensechart.css";
import { useEffect, useState } from "react";
import axios from "axios";

interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  expense_date: string;
}

interface ChartData {
  name: string;
  value: number;
}

const COLORS = [
  "#2563eb",
  "#06b6d4",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
];

function ExpenseChart() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [data, setData] = useState<ChartData[]>([]);

  useEffect(() => {
    if (user.id) {
      fetchExpenses();
    }
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await axios.get<Expense[]>(
        `http://localhost:5000/api/expense/${user.id}`
      );

      const expenses = response.data;

      const grouped: Record<string, number> = {};

      expenses.forEach((expense) => {
        if (grouped[expense.category]) {
          grouped[expense.category] += Number(expense.amount);
        } else {
          grouped[expense.category] = Number(expense.amount);
        }
      });

      const chartData: ChartData[] = Object.keys(grouped).map((category) => ({
        name: category,
        value: grouped[category],
      }));

      setData(chartData);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  return (
    <div className="chart-card">
      <h2>Expense Overview</h2>

      {data.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            marginTop: "120px",
            color: "#666",
          }}
        >
          No expense data available
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default ExpenseChart;