import "./report.css";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaMoneyBillWave,
  FaWallet,
  FaPiggyBank,
  FaChartPie,
  FaCalendarAlt,
} from "react-icons/fa";

function Reports() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [salary, setSalary] = useState(0);
  const [expenses, setExpenses] = useState(0);
  const [savings, setSavings] = useState(0);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const salaryRes = await axios.get(
        `http://localhost:5000/api/salary/${user.id}`
      );

      let currentSalary = 0;

      if (salaryRes.data.length > 0) {
        currentSalary = Number(salaryRes.data[0].salary);
      }

      const expenseRes = await axios.get(
        `http://localhost:5000/api/expense/${user.id}`
      );

      const totalExpense = expenseRes.data.reduce(
        (sum: number, item: any) => sum + Number(item.amount),
        0
      );

      setSalary(currentSalary);
      setExpenses(totalExpense);
      setSavings(currentSalary - totalExpense);
    } catch (error) {
      console.log(error);
    }
  };

  const percentage =
    salary > 0 ? ((savings / salary) * 100).toFixed(1) : "0";

  return (
    <div className="report-page">

      <h1>📊 Financial Reports</h1>

      <div className="report-grid">

        <div className="report-card salary">

          <FaMoneyBillWave />

          <h2>Total Salary</h2>

          <h1>₹ {salary.toLocaleString()}</h1>

        </div>

        <div className="report-card expense">

          <FaWallet />

          <h2>Total Expenses</h2>

          <h1>₹ {expenses.toLocaleString()}</h1>

        </div>

        <div className="report-card saving">

          <FaPiggyBank />

          <h2>Total Savings</h2>

          <h1>₹ {savings.toLocaleString()}</h1>

        </div>

        <div className="report-card percent">

          <FaChartPie />

          <h2>Savings Rate</h2>

          <h1>{percentage}%</h1>

        </div>

      </div>

      <div className="summary-card">

        <h2>
          <FaCalendarAlt />
          Monthly Financial Summary
        </h2>

        <table>

          <tbody>

            <tr>
              <td>Total Salary</td>
              <td>₹ {salary.toLocaleString()}</td>
            </tr>

            <tr>
              <td>Total Expenses</td>
              <td>₹ {expenses.toLocaleString()}</td>
            </tr>

            <tr>
              <td>Total Savings</td>
              <td>₹ {savings.toLocaleString()}</td>
            </tr>

            <tr>
              <td>Savings Percentage</td>
              <td>{percentage}%</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Reports;