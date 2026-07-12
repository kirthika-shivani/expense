import "./expense.css";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaWallet,
  FaPlusCircle,
  FaTrash,
  FaMoneyBillWave,
  FaCalendarAlt,
} from "react-icons/fa";

interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  expense_date: string;
}

function Expenses() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [expenseDate, setExpenseDate] = useState("");

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [totalExpense, setTotalExpense] = useState(0);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/expense/${user.id}`
      );

      setExpenses(response.data);

      const total = response.data.reduce(
        (sum: number, item: Expense) => sum + Number(item.amount),
        0
      );

      setTotalExpense(total);
    } catch (error) {
      console.log(error);
    }
  };

  const addExpense = async () => {
    if (!title || !amount || !expenseDate) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/expense/add",
        {
          user_id: user.id,
          title,
          amount: Number(amount),
          category,
          expense_date: expenseDate,
        }
      );

      alert(response.data.message);

      setTitle("");
      setAmount("");
      setCategory("Food");
      setExpenseDate("");

      fetchExpenses();
    } catch (error: any) {
      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server Error");
      }
    }
  };

  const deleteExpense = async (id: number) => {
    if (!window.confirm("Delete this expense?")) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/expense/delete/${id}`
      );

      fetchExpenses();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="expense-page">

      <h1 className="page-title">💸 Expense Management</h1>

      {/* Summary Card */}

      <div className="expense-summary-card">

        <div className="summary-left">

          <FaWallet className="wallet-icon"/>

          <div>

            <h2>Total Expenses</h2>

            <h1>₹ {totalExpense.toLocaleString()}</h1>

            <p>Track all your monthly expenses</p>

          </div>

        </div>

      </div>

      {/* Add Expense */}

      <div className="expense-form-card">

        <h2>
          <FaMoneyBillWave />
          Add Expense
        </h2>

        <div className="form-grid">

          <input
            type="text"
            placeholder="Expense Title"
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e)=>setAmount(e.target.value)}
          />

          <select
            value={category}
            onChange={(e)=>setCategory(e.target.value)}
          >

            <option>Food</option>
            <option>Shopping</option>
            <option>Travel</option>
            <option>Bills</option>
            <option>Entertainment</option>
            <option>Medical</option>
            <option>Education</option>
            <option>Others</option>

          </select>

          <input
            type="date"
            value={expenseDate}
            onChange={(e)=>setExpenseDate(e.target.value)}
          />

        </div>

        <button
          className="add-btn"
          onClick={addExpense}
        >
          <FaPlusCircle />
          Add Expense
        </button>

      </div>

      {/* Expense Table */}

      <div className="expense-table-card">

        <h2>
          <FaCalendarAlt />
          Expense History
        </h2>

        <table>

          <thead>

            <tr>

              <th>Date</th>

              <th>Title</th>

              <th>Category</th>

              <th>Amount</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {expenses.length===0 ? (

              <tr>

                <td colSpan={5}>
                  No Expenses Found
                </td>

              </tr>

            ) : (

              expenses.map((expense)=>(

                <tr key={expense.id}>

                  <td>{expense.expense_date}</td>

                  <td>{expense.title}</td>

                  <td>

                    <span className="category-badge">

                      {expense.category}

                    </span>

                  </td>

                  <td>

                    ₹ {Number(expense.amount).toLocaleString()}

                  </td>

                  <td>

                    <button
                      className="delete-btn"
                      onClick={()=>deleteExpense(expense.id)}
                    >

                      <FaTrash />

                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Expenses;