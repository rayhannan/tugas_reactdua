import React from "react";
import { NavLink } from "react-router-dom";
import "./Nav.css";

export default function Nav() {
  return (
    <nav className="app-nav">
      <div className="container d-flex align-items-center justify-content-between py-3">
        <div className="d-flex align-items-center gap-3">
          <img src="https://vitejs.dev/logo.svg" alt="logo" className="nav-logo" />
          <span className="nav-brand">My Web Project</span>
        </div>

        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Home
          </NavLink>
          <NavLink to="/team" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Team
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
}