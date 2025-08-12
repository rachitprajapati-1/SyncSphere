import React, { useState } from "react";
import axios from "axios";

 function AdminPanel() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const addTask = async () => {
    await axios.post("http://localhost:5000/tasks/add", { title, description });
    alert("Task Added");
    setTitle("");
    setDescription("");
  };

  return (
    <div className="container mt-4">
      <h3>Admin Panel - Add Task</h3>
      <input className="form-control mt-2" placeholder="Task Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea className="form-control mt-2" placeholder="Task Description" value={description} onChange={e => setDescription(e.target.value)} />
      <button className="btn btn-primary mt-3" onClick={addTask}>Add Task</button>
    </div>
  );
}
export default AdminPanel;