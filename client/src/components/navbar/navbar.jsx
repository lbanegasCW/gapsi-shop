import React from "react";
import { NavLink } from "react-router-dom";
import gapsiLogo from "../../assets/logo.png"

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm">
      <div className="container">
        {/* Logo */}
        <NavLink to="/proveedores" className="navbar-brand d-flex align-items-center">
          <img
            src={gapsiLogo}
            alt="Gapsi logo"
            style={{ height: 50, borderRadius: "50%", marginRight: 8 }}
          />
        </NavLink>

        {/* Menú */}
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <NavLink
              to="/proveedores"
              className={({ isActive }) =>
                "nav-link" + (isActive ? " active fw-bold" : "")
              }
            >
              Proveedores
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
