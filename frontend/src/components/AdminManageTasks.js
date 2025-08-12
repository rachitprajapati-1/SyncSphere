import React, { useEffect, useState } from "react";
import axios from "axios";
function AdminManageTasks() {
  const [tasks, setTasks] = useState([]);
  const [editTaskId, setEditTaskId] = useState(null);
  const [form, setForm] = useState({ title: "", description: "", deadline: "" });

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    refreshTasks();
  }, []);

  const refreshTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/tasks/unaccepted");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (task) => {
    setEditTaskId(task._id);
    setForm({
      title: task.title,
      description: task.description,
      deadline: task.deadline ? task.deadline.split("T")[0] : ""
    });
  };

  const saveEdit = async () => {
    try {
      await axios.put(`http://localhost:5000/tasks/edit/${editTaskId}`, form);
      setEditTaskId(null);
      refreshTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      refreshTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Manage Tasks (Not Accepted)</h3>
      <div className="row">
        {tasks.length === 0 && (
          <p className="text-muted text-center">No unaccepted tasks found.</p>
        )}

        {tasks.map((task) => (
          <div key={task._id} className="col-md-4 mb-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                {editTaskId === task._id ? (
                  <>
                    <input
                      className="form-control mb-2"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                    />
                    <textarea
                      className="form-control mb-2"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />
                    <input
                      type="date"
                      className="form-control mb-3"
                      value={form.deadline}
                      min={today}
                      onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                    />
                    <div className="d-flex justify-content-between">
                      <button className="btn btn-success btn-sm" onClick={saveEdit}>
                        💾 Save
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditTaskId(null)}
                      >
                        ❌ Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h5 className="card-title">{task.title}</h5>
                    <p className="card-text text-muted">{task.description}</p>
                    <p className="mb-1">
                      <strong>Deadline:</strong>{" "}
                      {task.deadline ? task.deadline.split("T")[0] : "No deadline"}
                    </p>
                    <div className="d-flex justify-content-between mt-3">
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => startEdit(task)}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteTask(task._id)}
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default AdminManageTasks;