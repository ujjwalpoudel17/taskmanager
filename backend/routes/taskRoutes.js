const express = require("express");
const router = express.Router();
const taskControllers = require("../controllers/taskControllers");
const { createTask, getTasks, updateTask, deleteTask } = require('../controllers/taskControllers');

router.post("/", taskControllers.createTask);
router.get("/", taskControllers.getTasks);
router.put("/:id", taskControllers.updateTask);
router.delete("/:id", taskControllers.deleteTask);

module.exports = router;