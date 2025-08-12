import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ isAdmin }) {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to={isAdmin ? "/admin/add-task" : "/employee"}>
        SyncSphere
      </Link>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav me-auto">
          {isAdmin ? (
            <>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/add-task">Add Task</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/manage-tasks">Manage Tasks</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/view-tasks">Accepted Tasks</Link>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link className="nav-link" to="/employee">Available Tasks</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/employee/my-task">My Task</Link>
              </li>
            </>
          )}
        </ul>
        <span className="navbar-text me-3">
          {username && `Logged in as ${username}`}
        </span>
        <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;