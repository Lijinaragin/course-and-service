const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");
const {
  getAllUsers, getUserById, updateUser, deleteUser,
  getAllRoles, createRole, updateRole, deleteRole,
  getAllCourses, getCourseById, createCourse, updateCourse, deleteCourse,
} = require("../controllers/adminController");

const isSuperAdmin = checkRole(["super_admin"]);
const isAdminOrAbove = checkRole(["super_admin", "admin"]);

// ─── Users (admin + super_admin) ────────────────────────────────
router.get("/users",     auth, isAdminOrAbove, getAllUsers);
router.get("/users/:id", auth, isAdminOrAbove, getUserById);
router.put("/users/:id", auth, isAdminOrAbove, updateUser);
router.delete("/users/:id", auth, isSuperAdmin, deleteUser);  // only super_admin can delete

// ─── Roles (super_admin only) ────────────────────────────────────
router.get("/roles",        auth, isSuperAdmin, getAllRoles);
router.post("/roles",       auth, isSuperAdmin, createRole);
router.put("/roles/:id",    auth, isSuperAdmin, updateRole);
router.delete("/roles/:id", auth, isSuperAdmin, deleteRole);

// ─── Courses (admin + super_admin) ──────────────────────────────
router.get("/courses",        auth, isAdminOrAbove, getAllCourses);
router.get("/courses/:id",    auth, isAdminOrAbove, getCourseById);
router.post("/courses",       auth, isAdminOrAbove, createCourse);
router.put("/courses/:id",    auth, isAdminOrAbove, updateCourse);
router.delete("/courses/:id", auth, isSuperAdmin, deleteCourse);  // only super_admin can delete

module.exports = router;
