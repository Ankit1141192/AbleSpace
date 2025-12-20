const express = require("express");
const router = express.Router();
const TaskController = require("../controllers/task.controller");
const auth = require("../middlewares/auth.middleware");

// Existing
router.post("/", auth, TaskController.createTask);
router.get("/", auth, TaskController.getTasks);
router.put("/:id", auth, TaskController.updateTask);

// ✅ ADD THIS
router.delete("/:id", auth, TaskController.deleteTask);

module.exports = router;
