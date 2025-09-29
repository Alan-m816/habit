// frontend/src/components/Sidebar.jsx
import React from "react";
import "./sidebar.css";

function Sidebar({ habits = [], completedCount = 0 }) {
  const total = habits.length;
  const pending = total - completedCount;

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Your Stats 📊</h2>
      <ul className="sidebar-stats">
        <li>Total Habits: <strong>{total}</strong></li>
        <li>Completed: <strong>{completedCount}</strong></li>
        <li>Pending: <strong>{pending >= 0 ? pending : 0}</strong></li>
      </ul>

      <div className="sidebar-section">
        <h3>🔥 Streak</h3>
        <p>3 days in a row! Keep it up 🚀</p>
      </div>

      <div className="sidebar-section">
        <h3>💡 Motivation</h3>
        <blockquote>
          “Success is the sum of small efforts, repeated day in and day out.”
        </blockquote>
      </div>
    </aside>
  );
}

export default Sidebar;
