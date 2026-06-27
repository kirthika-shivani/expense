import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

import "./Topbar.css";

function Topbar() {
  return (
    <div className="topbar">

      <h1>Dashboard</h1>

      <div className="top-right">

        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search..."
          />
        </div>

        <FaBell className="icon" />

        <div className="profile">

          <FaUserCircle className="profile-icon" />

          <span>user</span>

        </div>

      </div>

    </div>
  );
}

export default Topbar;