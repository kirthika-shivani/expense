import "./expense.css";
import {
  FaWallet,
  FaPlusCircle,
  FaShoppingCart,
  FaUtensils,
  FaBus,
  FaGamepad
} from "react-icons/fa";

function Expenses() {
  const totalExpense = 20000;

  return (
    <div className="expense-page">

      <h1>💳 Expenses</h1>

      <div className="expense-card">

        <div className="expense-icon">
          <FaWallet />
        </div>

        <div className="expense-info">
          <h2>Total Expenses</h2>
          <h1>₹{totalExpense.toLocaleString()}</h1>

          <button className="add-expense-btn">
            <FaPlusCircle />
            Add Expense
          </button>

        </div>

      </div>

      <div className="expense-summary">

        <div className="summary-box">
          <FaShoppingCart className="summary-icon" />
          <h3>Shopping</h3>
          <h2>₹8,000</h2>
        </div>

        <div className="summary-box">
          <FaUtensils className="summary-icon" />
          <h3>Food</h3>
          <h2>₹5,000</h2>
        </div>

        <div className="summary-box">
          <FaBus className="summary-icon" />
          <h3>Travel</h3>
          <h2>₹4,000</h2>
        </div>

        <div className="summary-box">
          <FaGamepad className="summary-icon" />
          <h3>Entertainment</h3>
          <h2>₹3,000</h2>
        </div>

      </div>

      <div className="expense-table">

        <h2>Recent Expenses</h2>

        <table>

          <thead>

            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td>26/06/2026</td>
              <td>Food</td>
              <td>Lunch</td>
              <td>₹500</td>
            </tr>

            <tr>
              <td>25/06/2026</td>
              <td>Shopping</td>
              <td>Clothes</td>
              <td>₹1200</td>
            </tr>

            <tr>
              <td>24/06/2026</td>
              <td>Travel</td>
              <td>Bus Ticket</td>
              <td>₹300</td>
            </tr>

            <tr>
              <td>23/06/2026</td>
              <td>Entertainment</td>
              <td>Movie</td>
              <td>₹800</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Expenses;