import "./recenttransactions.css";
import { FaHamburger, FaShoppingBag, FaCar, FaBolt } from "react-icons/fa";

function RecentTransactions() {
  const transactions = [
    {
      id: 1,
      icon: <FaHamburger />,
      category: "Food",
      date: "26 Jun 2026",
      amount: "₹500",
      status: "Paid",
    },
    {
      id: 2,
      icon: <FaShoppingBag />,
      category: "Shopping",
      date: "25 Jun 2026",
      amount: "₹1,200",
      status: "Paid",
    },
    {
      id: 3,
      icon: <FaCar />,
      category: "Travel",
      date: "24 Jun 2026",
      amount: "₹800",
      status: "Paid",
    },
    {
      id: 4,
      icon: <FaBolt />,
      category: "Electricity",
      date: "22 Jun 2026",
      amount: "₹1,500",
      status: "Pending",
    },
  ];

  return (
    <div className="transactions-card">
      <h2>Recent Transactions</h2>

      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td className="category">
                <span className="icon">{transaction.icon}</span>
                {transaction.category}
              </td>

              <td>{transaction.date}</td>

              <td>{transaction.amount}</td>

              <td>
                <span
                  className={
                    transaction.status === "Paid"
                      ? "paid"
                      : "pending"
                  }
                >
                  {transaction.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentTransactions;