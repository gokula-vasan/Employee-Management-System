import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../authContext";

export default function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) => isActive ? "nav-link active fw-bold" : "nav-link";

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container-fluid">
        <a className="navbar-brand navbar-brand ms-2" onClick={() => navigate(isAuthenticated ? "/dashboard" : "/login")} style={{ cursor: "pointer" }}>
          <img src="https://i.pravatar.cc/36?img=7" alt="logo" className="rounded me-2" /> Employee Management System
        </a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#emsNav" aria-controls="emsNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        

        <div className="collapse navbar-collapse" id="emsNav ">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink></li>
            <li className="nav-item"><NavLink to="/employees" className={linkClass}>Employees</NavLink></li>
            <li className="nav-item"><NavLink to="/attendance" className={linkClass}>Attendance</NavLink></li>
            <li className="nav-item"><NavLink to="/leaverequest" className={linkClass}>Leave</NavLink></li>
            <li className="nav-item"><NavLink to="/payroll" className={linkClass}>Payroll</NavLink></li>
          </ul>

          <div className="d-flex align-items-center">
            {isAuthenticated ? (
              <>
                <span className="me-3 text-secondary small">{user?.name}</span>
                <button className="btn btn-outline-danger btn-sm" onClick={logout}><i className="fa fa-sign-out-alt me-1"></i>Logout</button>
              </>
            ) : (
              <button className="btn btn-primary btn-sm" onClick={() => navigate("/login")}>Login</button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
