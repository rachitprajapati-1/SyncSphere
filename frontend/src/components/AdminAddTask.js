import React, { useState } from "react";
import axios from "axios";

function AdminAddTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const addTask = async () => {
    if (!title || !description || !deadline) {
      alert("Please fill all fields");
      return;
    }
    try {
      await axios.post("http://localhost:5000/tasks/add", {
        title,
        description,
        deadline,
        status: "Pending" // ✅ ensures new tasks appear in Manage Tasks
      });
      alert("Task Added Successfully");
      setTitle("");
      setDescription("");
      setDeadline("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h3 className="card-title mb-4 text-center">Add New Task</h3>

          <div className="mb-3">
            <label className="form-label fw-bold">Task Title</label>
            <input
              className="form-control"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Task Description</label>
            <textarea
              className="form-control"
              placeholder="Enter task description"
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Deadline</label>
            <input
              type="date"
              className="form-control"
              value={deadline}
              min={today}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>

          <div className="d-grid">
            <button className="btn btn-primary btn-lg" onClick={addTask}>
              ➕ Add Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default AdminAddTask;