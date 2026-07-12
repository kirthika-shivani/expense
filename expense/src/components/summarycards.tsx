import "./summarycards.css";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaMoneyBillWave,
  FaWallet,
  FaPiggyBank,
  FaChartLine,
} from "react-icons/fa";

function SummaryCards() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [salary, setSalary] = useState(0);
  const [expenses, setExpenses] = useState(0);
  const [savings, setSavings] = useState(0);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    if (user.id) {
      fetchSummary();
    }
  }, []);

  const fetchSummary = async () => {
    try {
      // Fetch Salary
      const salaryRes = await axios.get(
        `http://localhost:5000/api/salary/${user.id}`
      );

      let totalSalary = 0;

      if (salaryRes.data.length > 0) {
        totalSalary = Number(salaryRes.data[0].salary);
      }

      // Fetch Expenses
      const expenseRes = await axios.get(
        `http://localhost:5000/api/expense/${user.id}`
      );

      const totalExpense = expenseRes.data.reduce(
        (sum: number, item: any) => sum + Number(item.amount),
        0
      );

      const totalSavings = totalSalary - totalExpense;

      const balancePercentage =
        totalSalary > 0
          ? (totalSavings / totalSalary) * 100
          : 0;

      setSalary(totalSalary);
      setExpenses(totalExpense);
      setSavings(totalSavings);
      setBalance(balancePercentage);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="summary-cards">

      <div className="card salary-card">

        <div className="icon">
          <FaMoneyBillWave />
        </div>

        <h3>Salary</h3>

        <h2>₹ {salary.toLocaleString()}</h2>

        <p>Monthly Income</p>

      </div>

      <div className="card expense-card">

        <div className="icon">
          <FaWallet />
        </div>

        <h3>Expenses</h3>

        <h2>₹ {expenses.toLocaleString()}</h2>

        <p>Total Expenses</p>

      </div>

      <div className="card savings-card">

        <div className="icon">
          <FaPiggyBank />
        </div>

        <h3>Savings</h3>

        <h2>₹ {savings.toLocaleString()}</h2>

        <p>Money Saved</p>

      </div>

      <div className="card balance-card">

        <div className="icon">
          <FaChartLine />
        </div>

        <h3>Balance</h3>

        <h2>{balance.toFixed(1)}%</h2>

        <p>Financial Health</p>

      </div>

    </div>
  );
}

export default SummaryCards;