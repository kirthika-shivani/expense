import "./savings.css";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaPiggyBank,
  FaMoneyBillWave,
  FaWallet,
} from "react-icons/fa";

function Savings() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [salary, setSalary] = useState(0);
  const [expense, setExpense] = useState(0);
  const [saving, setSaving] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Get Salary
      const salaryRes = await axios.get(
        `http://localhost:5000/api/salary/${user.id}`
      );

      let currentSalary = 0;

      if (salaryRes.data.length > 0) {
        currentSalary = Number(salaryRes.data[0].salary);
      }

      // Get Expenses
      const expenseRes = await axios.get(
        `http://localhost:5000/api/expense/${user.id}`
      );

      const totalExpense = expenseRes.data.reduce(
        (sum: number, item: any) =>
          sum + Number(item.amount),
        0
      );

      setSalary(currentSalary);
      setExpense(totalExpense);
      setSaving(currentSalary - totalExpense);

    } catch (error) {
      console.log(error);
    }
  };

  const percentage =
    salary > 0 ? (saving / salary) * 100 : 0;

  return (
    <div className="saving-page">

      <h1>💰 Savings Overview</h1>

      <div className="saving-grid">

        <div className="saving-card salary">

          <FaMoneyBillWave />

          <h2>Salary</h2>

          <h1>₹ {salary.toLocaleString()}</h1>

        </div>

        <div className="saving-card expense">

          <FaWallet />

          <h2>Total Expenses</h2>

          <h1>₹ {expense.toLocaleString()}</h1>

        </div>

        <div className="saving-card saving">

          <FaPiggyBank />

          <h2>Total Savings</h2>

          <h1>₹ {saving.toLocaleString()}</h1>

        </div>

      </div>

      <div className="progress-card">

        <h2>Savings Progress</h2>

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{
              width: `${percentage}%`,
            }}
          ></div>

        </div>

        <p>

          {percentage.toFixed(1)}% of your salary is saved.

        </p>

      </div>

    </div>
  );
}

export default Savings;