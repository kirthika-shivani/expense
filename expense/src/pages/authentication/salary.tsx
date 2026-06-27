import "./salary.css";
import { FaMoneyBillWave, FaCalendarAlt, FaEdit } from "react-icons/fa";

function Salary() {
  const monthlySalary = 60000;

  return (
    <div className="salary-page">

      <h1>💰 Salary Details</h1>

      <div className="salary-card">

        <div className="salary-icon">
          <FaMoneyBillWave />
        </div>

        <div className="salary-info">
          <h2>Current Monthly Salary</h2>
          <h1>₹{monthlySalary.toLocaleString()}</h1>

          <p>
            <FaCalendarAlt /> Received every month on the 1st
          </p>

          <button className="update-btn">
            <FaEdit />
            Update Salary
          </button>

        </div>

      </div>

      <div className="salary-summary">

        <div className="summary-box">
          <h3>Monthly Salary</h3>
          <h2>₹60,000</h2>
        </div>

        <div className="summary-box">
          <h3>Annual Salary</h3>
          <h2>₹7,20,000</h2>
        </div>

        <div className="summary-box">
          <h3>Total Received</h3>
          <h2>₹1,80,000</h2>
        </div>

      </div>

      <div className="salary-history">

        <h2>Salary History</h2>

        <table>

          <thead>
            <tr>
              <th>Month</th>
              <th>Salary</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>April 2026</td>
              <td>₹60,000</td>
              <td>✅ Credited</td>
            </tr>

            <tr>
              <td>May 2026</td>
              <td>₹60,000</td>
              <td>✅ Credited</td>
            </tr>

            <tr>
              <td>June 2026</td>
              <td>₹60,000</td>
              <td>✅ Credited</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Salary;