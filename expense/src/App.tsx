import { Routes, Route } from "react-router-dom";

import Login from "./pages/authentication/login";
import Register from "./pages/authentication/register";
import Dashboard from "./pages/authentication/dashboard";
import Salary from "./pages/authentication/salary";
import Expenses from "./pages/authentication/expense";
import Savings from "./pages/authentication/savings";
import Reports from "./pages/authentication/report";
import Settings from "./pages/authentication/settings";

function App() {
  return (
    <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/salary" element={<Salary />} />
    <Route path="/expenses" element={<Expenses />} />
    <Route path="/savings" element={<Savings />} />
    <Route path="/reports" element={<Reports />} />
    <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default App;