const express = require("express");
const { adminOnly, protect } = require("../middlewares/authMiddleware");
const { exportTasksReport, exportUsersReport } = require("../controller/reportController");

const router = express.Router();

router.get("/export/tasks", protect, adminOnly, exportTasksReport); //Export all task as excel pdf
router.get("/export/users", protect, adminOnly, exportUsersReport); //Export user task report

module.exports = router;
