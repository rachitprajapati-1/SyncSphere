const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// =======================
// 📌 ADMIN ROUTES
// =======================

// Add a new task
router.post("/add", async (req, res) => {
  try {
    const { title, description, deadline } = req.body;
    const newTask = new Task({
      title,
      description,
      deadline,
      status: "Pending" // default so it shows in Manage Tasks until accepted
    });
    await newTask.save();
    res.json(newTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// View all tasks
router.get("/all", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// View accepted tasks (In Progress or Completed)
router.get("/accepted", async (req, res) => {
  try {
    const tasks = await Task.find({ status: { $in: ["In Progress", "Completed"] } });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// View unaccepted tasks (Pending only)
router.get("/unaccepted", async (req, res) => {
  try {
    const tasks = await Task.find({ status: "Pending" });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Edit a task
router.put("/edit/:id", async (req, res) => {
  try {
    const { title, description, deadline } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, deadline },
      { new: true }
    );
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a task
router.delete("/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =======================
// 📌 EMPLOYEE ROUTES
// =======================

// Available tasks (Pending only)
router.get("/available", async (req, res) => {
  try {
    const tasks = await Task.find({ status: "Pending" });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Employee's current active task
router.get("/mytask/:username", async (req, res) => {
  try {
    const task = await Task.findOne({ assignedTo: req.params.username, status: "In Progress" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Accept task (set status to In Progress)
router.put("/accept/:id", async (req, res) => {
  try {
    const { assignedTo } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { status: "In Progress", assignedTo },
      { new: true }
    );
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mark task as Completed
router.put("/complete/:id", async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { status: "Completed" },
      { new: true }
    );
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
