import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEnvelope, FaLock, FaWallet } from "react-icons/fa";

import "./login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    console.log(response.data);

    alert(response.data.message);

    localStorage.setItem("user", JSON.stringify(response.data.user));

    navigate("/dashboard");
  } catch (error: any) {
    console.log(error);

    if (error.response) {
      console.log(error.response.data);
      alert(error.response.data.message || JSON.stringify(error.response.data));
    } else {
      alert("Cannot connect to backend");
    }
  }
};

  return (
    <div className="login-page">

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

        <div className="login-card">

          <h2>Welcome Back</h2>

          <p className="subtitle">
            Login to continue
          </p>

          <form onSubmit={handleLogin}>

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

            <button type="submit">
              Login
            </button>

          </form>

          <p className="bottom-text">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;