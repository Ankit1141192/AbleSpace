const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const controller = require("../controllers/task.controller");

router.use(auth);

router.post("/", controller.createTask);
router.get("/", controller.getTasks);
router.put("/:id", controller.updateTask);

module.exports = router;
