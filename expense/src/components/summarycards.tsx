import "./summarycards.css";

function SummaryCards() {
  return (
    <div className="summary-cards">

      <div className="card">
        <h3>Salary</h3>
        <p>₹60,000</p>
      </div>

      <div className="card">
        <h3>Expenses</h3>
        <p>₹20,000</p>
      </div>

      <div className="card">
        <h3>Savings</h3>
        <p>₹40,000</p>
      </div>

      <div className="card">
        <h3>Balance</h3>
        <p>67%</p>
      </div>

    </div>
  );
}

export default SummaryCards;