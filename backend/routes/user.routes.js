const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const controller = require("../controllers/user.controller");

router.use(auth);

router.get("/me", controller.getProfile);
router.put("/me", controller.updateProfile);

module.exports = router;
