const TaskService = require("../services/task.service");

test("should create a task", async () => {
  const task = await TaskService.createTask(
    { title: "Test Task" },
    "507f191e810c19729de860ea"
  );
  expect(task.title).toBe("Test Task");
});
