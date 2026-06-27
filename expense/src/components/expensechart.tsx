import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import "./expensechart.css";

const data = [
  { name: "Food", value: 8000 },
  { name: "Shopping", value: 6000 },
  { name: "Travel", value: 4000 },
  { name: "Bills", value: 3000 },
  { name: "Others", value: 2000 },
];

const COLORS = [
  "#2563eb",
  "#06b6d4",
  "#10b981",
  "#f59e0b",
  "#ef4444",
];

function ExpenseChart() {
  return (
    <div className="chart-card">
      <h2>Expense Overview</h2>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={120}
            label
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ExpenseChart;