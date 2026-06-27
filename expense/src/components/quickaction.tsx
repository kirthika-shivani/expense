import "./quickaction.css";
import {
  FaPlusCircle,
  FaWallet,
  FaPiggyBank,
  FaFileExport,
} from "react-icons/fa";

function QuickActions() {
  return (
    <div className="quick-action">
      <h2>Quick Actions</h2>

      <div className="actions-grid">
        <button className="action-btn">
          <FaPlusCircle className="action-icon" />
          <span>Add Expense</span>
        </button>

        <button className="action-btn">
          <FaWallet className="action-icon" />
          <span>Add Salary</span>
        </button>

        <button className="action-btn">
          <FaPiggyBank className="action-icon" />
          <span>Add Savings</span>
        </button>

        <button className="action-btn">
          <FaFileExport className="action-icon" />
          <span>Export Report</span>
        </button>
      </div>
    </div>
  );
}

export default QuickActions;