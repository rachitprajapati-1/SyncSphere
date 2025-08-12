import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function EmployeePanel() {
  const [tasks, setTasks] = useState([]);
  const [hasActiveTask, setHasActiveTask] = useState(false);
  const username = localStorage.getItem("username") || "Guest";

  const checkActiveTask = useCallback(async () => {
    try {
      const res = await axios.get(`http://localhost:5000/tasks/mytask/${username}`);
      setHasActiveTask(!!res.data);
    } catch (err) {
      console.error(err);
    }
  }, [username]);

  const fetchAvailableTasks = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/tasks/available");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    checkActiveTask();
    fetchAvailableTasks();
  }, [checkActiveTask, fetchAvailableTasks]);

  const acceptTask = async (id) => {
    if (hasActiveTask) {
      alert("You already have an active task. Complete it before accepting another.");
      return;
    }
    try {
      await axios.put(`http://localhost:5000/tasks/accept/${id}`, { assignedTo: username });
      checkActiveTask();
      fetchAvailableTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Welcome, <span className="text-primary">{username}</span></h3>
      <div className="row">
        {tasks.length === 0 && (
          <p className="text-muted text-center">No available tasks.</p>
        )}
        {tasks.map(task => (
          <div key={task._id} className="col-md-4 mb-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="card-title">{task.title}</h5>
                <p className="card-text text-muted">{task.description}</p>
                <p><strong>Deadline:</strong> {task.deadline ? task.deadline.split("T")[0] : "No deadline"}</p>
                <span className="badge bg-secondary">{task.status}</span>
                <div className="mt-3">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => acceptTask(task._id)}
                  >
                    ✅ Accept Task
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


export default EmployeePanel;