import "./settings.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaEnvelope,
  FaLock,
  FaMoon,
  FaBell,
  FaSignOutAlt,
  FaSave,
} from "react-icons/fa";

function Settings() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const updatePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Password update feature will be connected to backend.");
  };

  return (
    <div className="settings-page">

      <h1>⚙ Settings</h1>

      <div className="profile-card">

        <FaUserCircle className="profile-icon"/>

        <h2>{user.name}</h2>

        <p>
          <FaEnvelope /> {user.email}
        </p>

      </div>

      <div className="settings-card">

        <h2>
          <FaLock />
          Change Password
        </h2>

        <input
          type="password"
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e)=>setCurrentPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e)=>setNewPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e)=>setConfirmPassword(e.target.value)}
        />

        <button
          className="save-btn"
          onClick={updatePassword}
        >
          <FaSave />
          Update Password
        </button>

      </div>

      <div className="settings-card">

        <h2>Preferences</h2>

        <div className="setting-item">

          <div>

            <FaMoon />

            Dark Mode

          </div>

          <label className="switch">

            <input type="checkbox"/>

            <span className="slider"></span>

          </label>

        </div>

        <div className="setting-item">

          <div>

            <FaBell />

            Notifications

          </div>

          <label className="switch">

            <input type="checkbox" defaultChecked/>

            <span className="slider"></span>

          </label>

        </div>

      </div>

      <button
        className="logout-btn"
        onClick={logout}
      >
        <FaSignOutAlt />
        Logout
      </button>

    </div>
  );
}

export default Settings;