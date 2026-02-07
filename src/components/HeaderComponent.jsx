import React from "react";

const HeaderComponent = ({ darkMode, toggleDarkMode }) => {
  return (
    <nav
      className={`navbar navbar-expand-lg ${
        darkMode ? "navbar-dark bg-dark" : "navbar-light bg-primary"
      } shadow`}
    >
      <div className="container">
        <a className="navbar-brand fw-bold text-white" href="/">
          <i className="bi bi-people-fill me-2"></i>
          Employee Management
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <a className="nav-link text-white" href="/">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link text-white" href="/addEmployee">
                Add Employee
              </a>
            </li>

            <li className="nav-item ms-3">
              <button
                className="btn btn-outline-light btn-sm"
                onClick={toggleDarkMode}
              >
                <i className={`bi ${darkMode ? "bi-sun" : "bi-moon"}`}></i>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default HeaderComponent;
