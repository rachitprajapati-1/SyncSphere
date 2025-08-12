import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/users/signup", {
        username,
        password,
        role
      });

      if (res.data.success) {
        alert("Signup successful! Please login.");
        navigate("/"); // redirect to login
      } else {
        alert(res.data.message || "Error signing up. Try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Error signing up. Try again.");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h3 className="mb-4 text-center">Signup</h3>
          <form onSubmit={handleSignup}>
            <input
              className="form-control mb-2"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              className="form-control mb-2"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <select
              className="form-control mb-3"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="admin">Admin</option>
              <option value="employee">Employee</option>
            </select>
            <button className="btn btn-success w-100 mb-3" type="submit">
              Signup
            </button>
          </form>
          <p className="text-center">
            Already have an account?{" "}
            <Link to="/">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;