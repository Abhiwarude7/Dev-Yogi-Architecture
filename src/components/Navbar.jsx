import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-white navbar-light sticky-top py-lg-0 px-lg-5">
      
      {/* Brand - Updated to match Screenshot 2026-01-18 122656.png */}
      <NavLink to="/" className="navbar-brand ms-4 ms-lg-0">
        <h1 className="text-primary m-0 d-flex align-items-center brand-name">
          <img
            className="me-3"
            src="/img/icons/icon-1.png" // हा तुमचा बिल्डिंग आयकॉन असावा
            alt="Icon"
            style={{ width: 45 }}
          />
          Dev Yogi
        </h1>
      </NavLink>

      {/* Toggle Button for Mobile */}
      <button
        className="navbar-toggler me-4"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarCollapse"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Menu Links */}
      <div className="collapse navbar-collapse" id="navbarCollapse">
        <div className="navbar-nav ms-auto p-4 p-lg-0">
          <NavLink to="/" className="nav-item nav-link" activeClassName="active">
            HOME
          </NavLink>
          <NavLink to="/about" className="nav-item nav-link">
            ABOUT
          </NavLink>
          <NavLink to="/services" className="nav-item nav-link">
            SERVICES
          </NavLink>

          {/* Pages Dropdown */}
          <div className="nav-item dropdown">
            <NavLink
              to="#"
              className="nav-link dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              PAGES
            </NavLink>
            <div className="dropdown-menu border-0 m-0 shadow-sm">
              <NavLink to="/feature" className="dropdown-item">Our Features</NavLink>
              <NavLink to="/projects" className="dropdown-item">Our Projects</NavLink>
              <NavLink to="/team" className="dropdown-item">Team Members</NavLink>
              <NavLink to="/appointment" className="dropdown-item">Appointment</NavLink>
              <NavLink to="/testimonial" className="dropdown-item">Testimonial</NavLink>
              <NavLink to="/404" className="dropdown-item">404 Page</NavLink>
            </div>
          </div>

          <NavLink to="/contact" className="nav-item nav-link">
            CONTACT
          </NavLink>
        </div>

        {/* CTA Button - Matches the brown color */}
        <NavLink
          to="/appointment"
          className="btn btn-primary py-3 px-4 d-none d-lg-block nav-btn"
        >
          Appointment
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;