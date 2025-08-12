import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function EmployeeMyTask() {
  const [task, setTask] = useState(null);
  const username = localStorage.getItem("username") || "";

  const fetchMyTask = useCallback(async () => {
    try {
      const res = await axios.get(`http://localhost:5000/tasks/mytask/${username}`);
      setTask(res.data);
    } catch (err) {
      console.error(err);
    }
  }, [username]);

  useEffect(() => {
    if (username) {
      fetchMyTask();
    }
  }, [username, fetchMyTask]);

  const completeTask = async (id) => {
    try {
      await axios.put(`http://localhost:5000/tasks/complete/${id}`);
      fetchMyTask();
    } catch (err) {
      console.error(err);
    }
  };

  if (!username) {
    return <p className="text-danger text-center mt-5">You are not logged in.</p>;
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-4">My Task</h3>
      {!task ? (
        <p className="text-muted">You have no active task.</p>
      ) : (
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h5 className="card-title">{task.title}</h5>
            <p className="card-text text-muted">{task.description}</p>
            <p><strong>Deadline:</strong> {task.deadline ? task.deadline.split("T")[0] : "No deadline"}</p>
            <span className={`badge ${task.status === "Completed" ? "bg-success" : "bg-warning text-dark"}`}>
              {task.status}
            </span>
            <div className="mt-3">
              <button
                className="btn btn-success btn-sm"
                onClick={() => completeTask(task._id)}
              >
                ✔ Mark as Completed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmployeeMyTask;