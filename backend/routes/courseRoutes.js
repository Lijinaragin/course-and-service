const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { getAllCourses, getCourseById, enrollCourse, unenrollCourse } = require("../controllers/courseController");

// Public
router.get("/", getAllCourses);
router.get("/:id", getCourseById);

// Authenticated
router.post("/:id/enroll", auth, enrollCourse);
router.delete("/:id/enroll", auth, unenrollCourse);

module.exports = router;
