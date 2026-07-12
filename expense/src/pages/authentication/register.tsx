import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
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

  const handleRegister = async (e: React.FormEvent) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/register",
      {
        name,
        email,
        password,
      }
    );

    alert(response.data.message);

    navigate("/");
  } catch (error: any) {
    if (error.response) {
      alert(error.response.data.message);
    } else {
      alert("Server Error");
    }
  }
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