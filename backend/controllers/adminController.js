const prisma = require("../prismaClient");

// ─── USER MANAGEMENT ────────────────────────────────────────────

exports.getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true, name: true, email: true, createdAt: true,
        role: { select: { id: true, name: true } },
      },
      orderBy: { id: "asc" },
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
      select: {
        id: true, name: true, email: true, createdAt: true,
        role: { select: { id: true, name: true } },
        enrollments: { include: { course: true } },
      },
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { name, email, roleId } = req.body;
    const user = await prisma.user.update({
      where: { id: Number(req.params.id) },
      data: { name, email, roleId: roleId ? Number(roleId) : undefined },
      select: { id: true, name: true, email: true, role: { select: { id: true, name: true } } },
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.enrollment.deleteMany({ where: { userId: id } });
    await prisma.user.delete({ where: { id } });
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ─── ROLE MANAGEMENT (super_admin only) ─────────────────────────

exports.getAllRoles = async (req, res) => {
  try {
    const roles = await prisma.role.findMany({
      include: { _count: { select: { users: true } } },
      orderBy: { id: "asc" },
    });
    res.json(roles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createRole = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ message: "Role name is required" });
    const role = await prisma.role.create({ data: { name, description } });
    res.status(201).json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateRole = async (req, res) => {
  try {
    const { name, description } = req.body;
    const role = await prisma.role.update({
      where: { id: Number(req.params.id) },
      data: { name, description },
    });
    res.json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteRole = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const usersWithRole = await prisma.user.count({ where: { roleId: id } });
    if (usersWithRole > 0)
      return res.status(400).json({ message: `Cannot delete: ${usersWithRole} users have this role` });
    await prisma.role.delete({ where: { id } });
    res.json({ message: "Role deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ─── COURSE MANAGEMENT ──────────────────────────────────────────

exports.getAllCourses = async (req, res) => {
  try {
    const courses = await prisma.course.findMany({
      include: { _count: { select: { enrollments: true } } },
      orderBy: { id: "asc" },
    });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const course = await prisma.course.findUnique({
      where: { id: Number(req.params.id) },
      include: { _count: { select: { enrollments: true } } },
    });
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createCourse = async (req, res) => {
  try {
    const { title, description, price, instructor } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });
    const course = await prisma.course.create({
      data: { title, description, price: Number(price) || 0, instructor },
    });
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const { title, description, price, instructor } = req.body;
    const course = await prisma.course.update({
      where: { id: Number(req.params.id) },
      data: { title, description, price: Number(price), instructor },
    });
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.enrollment.deleteMany({ where: { courseId: id } });
    await prisma.course.delete({ where: { id } });
    res.json({ message: "Course deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
