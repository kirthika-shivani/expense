import "./settings.css";
import {
  FaUserCircle,
  FaLock,
  FaBell,
  FaMoon,
  FaSave,
} from "react-icons/fa";

function Settings() {
  return (
    <div className="settings-page">

      <h1>⚙ Settings</h1>

      <div className="settings-card">

        <h2>
          <FaUserCircle /> Profile Information
        </h2>

        <div className="input-group">
          <label>Full Name</label>
          <input type="text" defaultValue="user" />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input type="email" defaultValue="user@gmail.com" />
        </div>

      </div>

      <div className="settings-card">

        <h2>
          <FaLock /> Change Password
        </h2>

        <div className="input-group">
          <label>Current Password</label>
          <input type="password" />
        </div>

        <div className="input-group">
          <label>New Password</label>
          <input type="password" />
        </div>

        <div className="input-group">
          <label>Confirm Password</label>
          <input type="password" />
        </div>

      </div>

      <div className="settings-card">

        <h2>
          <FaBell /> Preferences
        </h2>

        <div className="toggle">

          <label>
            <FaBell /> Email Notifications
          </label>

          <input type="checkbox" defaultChecked />

        </div>

        <div className="toggle">

          <label>
            <FaMoon /> Dark Mode
          </label>

          <input type="checkbox" />

        </div>

      </div>

      <button className="save-btn">
        <FaSave />
        Save Changes
      </button>

    </div>
  );
}

export default Settings;