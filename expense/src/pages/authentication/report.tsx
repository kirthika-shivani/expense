import "./report.css";
import {
  FaMoneyBillWave,
  FaWallet,
  FaPiggyBank,
  FaChartPie,
} from "react-icons/fa";

function Reports() {
  const salary = 60000;
  const expenses = 20000;
  const savings = 40000;

  const reportData = [
    { category: "Food", amount: "₹8,000" },
    { category: "Shopping", amount: "₹6,000" },
    { category: "Travel", amount: "₹4,000" },
    { category: "Bills", amount: "₹2,000" },
  ];

  return (
    <div className="report-page">

      <h1>📊 Financial Reports</h1>

      <div className="report-cards">

        <div className="report-card salary">
          <FaMoneyBillWave className="report-icon" />
          <h3>Total Salary</h3>
          <h2>₹{salary.toLocaleString()}</h2>
        </div>

        <div className="report-card expense">
          <FaWallet className="report-icon" />
          <h3>Total Expenses</h3>
          <h2>₹{expenses.toLocaleString()}</h2>
        </div>

        <div className="report-card savings">
          <FaPiggyBank className="report-icon" />
          <h3>Total Savings</h3>
          <h2>₹{savings.toLocaleString()}</h2>
        </div>

      </div>

      <div className="summary-section">

        <h2>
          <FaChartPie /> Monthly Summary
        </h2>

        <table>

          <thead>
            <tr>
              <th>Month</th>
              <th>Salary</th>
              <th>Expenses</th>
              <th>Savings</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td>April 2026</td>
              <td>₹60,000</td>
              <td>₹18,000</td>
              <td>₹42,000</td>
            </tr>

            <tr>
              <td>May 2026</td>
              <td>₹60,000</td>
              <td>₹22,000</td>
              <td>₹38,000</td>
            </tr>

            <tr>
              <td>June 2026</td>
              <td>₹60,000</td>
              <td>₹20,000</td>
              <td>₹40,000</td>
            </tr>

          </tbody>

        </table>

      </div>

      <div className="category-report">

        <h2>Expense Categories</h2>

        <table>

          <thead>
            <tr>
              <th>Category</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>

            {reportData.map((item, index) => (
              <tr key={index}>
                <td>{item.category}</td>
                <td>{item.amount}</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Reports;