import "./budgetprogress.css";

function BudgetProgress() {
  const salary = 60000;
  const expenses = 20000;
  const savings = salary - expenses;

  const expensePercentage = (expenses / salary) * 100;
  const savingsPercentage = (savings / salary) * 100;

  return (
    <div className="budget-card">
      <h2>Budget Progress</h2>

      <div className="progress-item">
        <div className="progress-header">git 
          <span>Expenses</span>
          <span>₹{expenses.toLocaleString()}</span>
        </div>

        <div className="progress-bar">
          <div
            className="expense-progress"
            style={{ width: `${expensePercentage}%` }}
          ></div>
        </div>
      </div>

      <div className="progress-item">
        <div className="progress-header">
          <span>Savings</span>
          <span>₹{savings.toLocaleString()}</span>
        </div>

        <div className="progress-bar">
          <div
            className="saving-progress"
            style={{ width: `${savingsPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default BudgetProgress;