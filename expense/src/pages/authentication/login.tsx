import "./login.css";
import { Link } from "react-router-dom";
import { FaEnvelope, FaLock, FaWallet } from "react-icons/fa";

function Login() {
  return (
    <div className="login-page">

      <div className="left-side">
        <div className="overlay">
          <FaWallet className="wallet-icon" />
          <h1>Expense Tracker</h1>
          <p>
            Manage your salary, expenses and savings in one secure place.
          </p>
        </div>
      </div>

      <div className="right-side">

        <div className="login-card">

          <h2>Welcome Back!</h2>

          <p className="subtitle">
            Login to continue
          </p>

          <div className="input-box">
            <FaEnvelope />
            <input
              type="email"
              placeholder="Email Address"
            />
          </div>

          <div className="input-box">
            <FaLock />
            <input
              type="password"
              placeholder="Password"
            />
          </div>

          <button>
            Login
          </button>

          <p>
            Don't have an account?

            <Link to="/register">
              Register
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;