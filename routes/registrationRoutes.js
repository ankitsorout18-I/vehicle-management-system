const express = require("express");
const controller = require("../controllers/registrationController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.route("/")
    .post(controller.create)
    .get(controller.getAll);

router.route("/:id")
    .get(controller.getById)
    .put(controller.update)
    .delete(controller.remove);

module.exports = router;