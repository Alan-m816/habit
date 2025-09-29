import React from "react";
import "./footer.css"


function Footer() {
  return (
    <footer className="dashboard-footer">
      <p>© {new Date().getFullYear()} Habit Tracker. Built with ❤️ by You.</p>
    </footer>
  );
}

export default Footer;
