const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  deadline: Date,
  status: { type: String, default: "Pending" },
  assignedTo: { type: String, default: "" }
});

module.exports = mongoose.model("Task", taskSchema);
