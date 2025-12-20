const TaskService = require("../services/task.service");

exports.createTask = async (req, res) => {
  const task = await TaskService.createTask(req.body, req.user.id);

  req.io.emit("taskCreated", task); // 🔴 realtime
  res.status(201).json(task);
};

exports.updateTask = async (req, res) => {
  const task = await TaskService.updateTask(req.params.id, req.body);

  req.io.emit("taskUpdated", task); // 🔴 realtime
  res.json(task);
};

exports.getTasks = async (req, res) => {
  const tasks = await TaskService.getTasks(req.query);
  res.json(tasks);
};
