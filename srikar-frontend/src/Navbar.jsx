// src/Navbar.js
import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  // Navbar container style
  const navStyle = {
    background: "linear-gradient(90deg, #2c3e50, #4ca1af)", // Neutral gradient
    padding: "14px 24px",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  };

  const brandStyle = {
    color: "white",
    fontWeight: "bold",
    fontSize: "1.6rem",
    marginRight: "24px",
    letterSpacing: "0.5px",
    textShadow: "1px 1px 4px rgba(0,0,0,0.4)",
    whiteSpace: "nowrap",
  };

  const dividerStyle = {
    width: "2px",
    height: "34px",
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    marginRight: "20px",
  };

  const linkBaseStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: 500,
    marginRight: "1.2rem",
    padding: "8px 14px",
    borderRadius: "6px",
    transition: "all 0.3s ease",
  };

  const getLinkStyle = (path) => {
    if (location.pathname === path) {
      return {
        ...linkBaseStyle,
        backgroundColor: "rgba(255, 255, 255, 0.15)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
      };
    }
    return linkBaseStyle;
  };

  const handleMouseEnter = (e) => {
    e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
    e.target.style.transform = "translateY(-2px)";
    e.target.style.boxShadow = "0 4px 10px rgba(0,0,0,0.25)";
  };

  const handleMouseLeave = (e) => {
    e.target.style.backgroundColor = "transparent";
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "none";
  };

  // 🔥 Added Sign Up Link
  const links = [
    { path: "/", label: "Home" },
    { path: "/login", label: "Login" },
    { path: "/signup", label: "Sign Up" }, // 👈 NEW
    { path: "/employee-dashboard", label: "Employee Dashboard" },
    { path: "/apply-leave", label: "Apply Leave" },
    { path: "/leave-history", label: "Leave History" },
    { path: "/leave-status", label: "Leave Status" },
    { path: "/send-email", label: "Send Email" },
    { path: "/admin-dashboard", label: "Admin Dashboard" },
    { path: "/admin/requests", label: "Manage Requests" },
    { path: "/admin/employees", label: "Manage Employees" },
    { path: "/admin/reports", label: "Reports" },
    { path: "/admin/settings", label: "Settings" },
    { path: "/admin/emails", label: "View Emails" },
    { path: "/not-found", label: "404 Page" },
    { path: "/task-time-sheets", label: "Task & Time Sheets" },
    { path: "/payslips", label: "Payslips" },
  ];

  return (
    <nav style={navStyle}>
      <div style={brandStyle}>RAYDEN HR Management</div>
      <div style={dividerStyle} />

      {links.map(({ path, label }) => (
        <Link
          key={path}
          to={path}
          style={getLinkStyle(path)}
          className={location.pathname === path ? "active-link" : ""}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
};

export default Navbar;
