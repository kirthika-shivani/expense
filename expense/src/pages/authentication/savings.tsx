import "./savings.css";
import { FaPiggyBank, FaBullseye, FaChartLine } from "react-icons/fa";

function Savings() {
  const savings = 40000;
  const goal = 100000;
  const percentage = (savings / goal) * 100;

  return (
    <div className="savings-page">

      <h1>🐷 Savings</h1>

      <div className="savings-card">

        <div className="savings-icon">
          <FaPiggyBank />
        </div>

        <div className="savings-info">
          <h2>Current Savings</h2>
          <h1>₹{savings.toLocaleString()}</h1>
          <p>Keep saving to reach your financial goal.</p>

          <button className="save-btn">
            Add Savings
          </button>
        </div>

      </div>

      <div className="summary-container">

        <div className="summary-box">
          <FaPiggyBank className="summary-icon" />
          <h3>Total Savings</h3>
          <h2>₹40,000</h2>
        </div>

        <div className="summary-box">
          <FaBullseye className="summary-icon" />
          <h3>Savings Goal</h3>
          <h2>₹1,00,000</h2>
        </div>

        <div className="summary-box">
          <FaChartLine className="summary-icon" />
          <h3>Progress</h3>
          <h2>{percentage.toFixed(0)}%</h2>
        </div>

      </div>

      <div className="goal-card">

        <h2>Savings Progress</h2>

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{ width: `${percentage}%` }}
          ></div>

        </div>

        <p>
          ₹{savings.toLocaleString()} saved out of ₹{goal.toLocaleString()}
        </p>

      </div>

      <div className="history-card">

        <h2>Savings History</h2>

        <table>

          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Source</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td>01/04/2026</td>
              <td>₹10,000</td>
              <td>Salary</td>
            </tr>

            <tr>
              <td>01/05/2026</td>
              <td>₹15,000</td>
              <td>Salary</td>
            </tr>

            <tr>
              <td>01/06/2026</td>
              <td>₹15,000</td>
              <td>Salary</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Savings;