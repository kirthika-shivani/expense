import "./dashboard.css";

import Sidebar from "../../components/sidebar";
import Topbar from "../../components/topbar";
import SummaryCards from "../../components/summarycards";
import ExpenseChart from "../../components/expensechart";
import BudgetProgress from "../../components/budgetprogress";
import RecentTransactions from "../../components/recenttransactions";
import QuickActions from "../../components/quickaction";

function Dashboard() {

  return (

    <div className="dashboard">

      <Sidebar />

      <div className="main-content">

        <Topbar />

        <SummaryCards />

        <div className="dashboard-grid">

          <div className="left-column">

            <ExpenseChart />

            <RecentTransactions />

          </div>

          <div className="right-column">

            <BudgetProgress />

            <QuickActions />

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;