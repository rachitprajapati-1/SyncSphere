import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function AdminViewTasks() {
  const [tasks, setTasks] = useState([]);

  const fetchAcceptedTasks = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/tasks/accepted");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    fetchAcceptedTasks();
  }, [fetchAcceptedTasks]);

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Accepted Tasks</h3>
      {tasks.length === 0 ? (
        <p className="text-muted">No accepted tasks yet.</p>
      ) : (
        <div className="row">
          {tasks.map(task => (
            <div key={task._id} className="col-md-4 mb-4">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <h5 className="card-title">{task.title}</h5>
                  <p className="card-text">{task.description}</p>
                  <p>
                    <strong>Assigned To:</strong>{" "}
                    {task.assignedTo || "N/A"}
                  </p>
                  <p>
                    <strong>Deadline:</strong>{" "}
                    {task.deadline ? task.deadline.split("T")[0] : "No deadline"}
                  </p>
                  <span
                    className={`badge ${
                      task.status === "Completed"
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {task.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminViewTasks;