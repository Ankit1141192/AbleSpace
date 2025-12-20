const Task = require("../models/Task");

exports.createTask = async (data, userId) => {
  return Task.create({ ...data, creatorId: userId });
};

exports.updateTask = async (id, data) => {
  return Task.findByIdAndUpdate(id, data, { new: true });
};

exports.getTasks = async (filters) => {
  return Task.find(filters).populate("assignedToId", "name email");
};

/* ✅ DELETE TASK */
exports.deleteTask = async (id) => {
  return Task.findByIdAndDelete(id);
};
