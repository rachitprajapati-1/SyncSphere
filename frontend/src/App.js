import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Navbar from "./components/Navbar";

import AdminAddTask from "./components/AdminAddTask";
import AdminManageTasks from "./components/AdminManageTasks";
import AdminViewTasks from "./components/AdminViewTasks";

import EmployeePanel from "./components/EmployeePanel";
import EmployeeMyTask from "./components/EmployeeMyTask";

// Role-based landing pages (match first link in Navbar)
const landingPages = {
  admin: "/admin/add-task",
  employee: "/employee",
};

function App() {
  const [isLoggedIn, setLoggedIn] = useState(!!localStorage.getItem("role"));
  const role = localStorage.getItem("role");

  // Update isLoggedIn when localStorage changes
  useEffect(() => {
    const handleStorageChange = () => {
      setLoggedIn(!!localStorage.getItem("role"));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <Router>
      {isLoggedIn && <Navbar isAdmin={role === "admin"} />}
      <Routes>
        {/* Public routes */}
        <Route
          path="/"
          element={<Login landingPages={landingPages} setLoggedIn={setLoggedIn} />}
        />
        <Route path="/signup" element={<Signup />} />

        {/* Admin routes */}
        <Route path="/admin/add-task" element={<AdminAddTask />} />
        <Route path="/admin/manage-tasks" element={<AdminManageTasks />} />
        <Route path="/admin/view-tasks" element={<AdminViewTasks />} />

        {/* Employee routes */}
        <Route path="/employee" element={<EmployeePanel />} />
        <Route path="/employee/my-task" element={<EmployeeMyTask />} />
      </Routes>
    </Router>
  );
}

export default App;