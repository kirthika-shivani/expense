import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaWallet,
} from "react-icons/fa";

import "./register.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Registration Successful!");

    navigate("/");
  };

  return (
    <div className="register-page">

      <div className="left-side">

        <div className="overlay">

          <FaWallet className="wallet-icon" />

          <h1>Expense Tracker</h1>

          <p>
            Track your salary, manage expenses,
            and grow your savings effortlessly.
          </p>

        </div>

      </div>

      <div className="right-side">

        <div className="register-card">

          <h2>Create Account</h2>

          <p className="subtitle">
            Start managing your finances today
          </p>

          <form onSubmit={handleRegister}>

            <div className="input-box">
              <FaUser />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="input-box">
              <FaEnvelope />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-box">
              <FaLock />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="input-box">
              <FaLock />
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit">
              Create Account
            </button>

          </form>

          <p className="bottom-text">
            Already have an account?
            <Link to="/"> Login</Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;