const TaskService = require("../services/task.service");

exports.createTask = async (req, res) => {
  const task = await TaskService.createTask(req.body, req.user.id);
  req.io.emit("taskCreated", task);
  res.status(201).json(task);
};

exports.updateTask = async (req, res) => {
  const task = await TaskService.updateTask(req.params.id, req.body);
  req.io.emit("taskUpdated", task);
  res.json(task);
};

exports.getTasks = async (req, res) => {
  const tasks = await TaskService.getTasks(req.query);
  res.json(tasks);
};

/* ✅ DELETE TASK */
exports.deleteTask = async (req, res) => {
  const { id } = req.params;

  const task = await TaskService.deleteTask(id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  req.io.emit("taskDeleted", task);
  res.json({ message: "Task deleted successfully" });
};
