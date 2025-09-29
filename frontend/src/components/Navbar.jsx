// frontend/src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import Time from "./Time";
import "./navbar.css";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem("token");

  const [openMenu, setOpenMenu] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Get stored user
  let user = null;
  try {
    const userData = localStorage.getItem("user");
    user = userData && userData !== "undefined" ? JSON.parse(userData) : null;
  } catch {
    user = null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h2 className="logo">Habit Tracker</h2>
        
        <Link to="/HealthRecommendation" className="health">HealthRecommendation</Link>

        <div className="nav-middle">
          {isAuthenticated && <Link to="/">Dashboard</Link>}
        </div>

        <div className="nav-right">
          {isAuthenticated ? (
            <>
              <Time />
              <div className="user-info">
                <img
                  src={`https://ui-avatars.com/api/?name=${user?.name || "U"}`}
                  alt="avatar"
                  className="avatar"
                  onClick={() => setOpenMenu(!openMenu)}
                />
                {openMenu && (
                  <div className="user-menu">
                    <p className="user-name">{user?.name || "User"}</p>
                    <p className="user-email">{user?.email}</p>
                    <button onClick={handleLogout} className="logout-btn">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
