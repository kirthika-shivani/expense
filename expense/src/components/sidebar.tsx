import "./sidebar.css";

import { NavLink } from "react-router-dom";

import {
    FaMoneyBillWave,
    FaHome,
    FaWallet,
    FaPiggyBank,
    FaChartPie,
    FaCog,
    FaSignOutAlt
} from "react-icons/fa";

function Sidebar() {
    return (
        <div className="sidebar">

            <div className="logo">

                <FaMoneyBillWave className="logo-icon" />

                <h1>
                    Expense
                    <br />
                    Tracker
                </h1>

            </div>

            <nav className="menu">

                <NavLink
                    to="/dashboard"
                    className={({ isActive }) => isActive ? "active" : ""}
                >
                    <FaHome />
                    Dashboard
                </NavLink>

                <NavLink to="/salary">
                    <FaWallet />
                    Salary
                </NavLink>

                <NavLink to="/expenses">
                    <FaMoneyBillWave />
                    Expenses
                </NavLink>

                <NavLink to="/savings">
                    <FaPiggyBank />
                    Savings
                </NavLink>

                <NavLink to="/reports">
                    <FaChartPie />
                    Reports
                </NavLink>

                <NavLink to="/settings">
                    <FaCog />
                    Settings
                </NavLink>

                <NavLink to="/">
                    <FaSignOutAlt />
                    Logout
                </NavLink>

            </nav>

        </div>
    );
}

export default Sidebar;