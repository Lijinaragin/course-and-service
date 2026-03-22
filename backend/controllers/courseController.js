const prisma = require("../prismaClient");

// GET all courses (public)
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await prisma.course.findMany({
      select: { id: true, title: true, description: true, price: true, instructor: true, createdAt: true },
    });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single course (public)
exports.getCourseById = async (req, res) => {
  try {
    const course = await prisma.course.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ENROLL in a course (authenticated)
exports.enrollCourse = async (req, res) => {
  try {
    const courseId = Number(req.params.id);
    const userId = req.user.userId;

    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) return res.status(404).json({ message: "Course not found" });

    const existing = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
    if (existing) return res.status(400).json({ message: "Already enrolled" });

    const enrollment = await prisma.enrollment.create({
      data: { userId, courseId },
    });
    res.status(201).json({ message: "Enrolled successfully", enrollment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UNENROLL from a course (authenticated)
exports.unenrollCourse = async (req, res) => {
  try {
    const courseId = Number(req.params.id);
    const userId = req.user.userId;

    const existing = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
    if (!existing) return res.status(404).json({ message: "Enrollment not found" });

    await prisma.enrollment.delete({
      where: { userId_courseId: { userId, courseId } },
    });
    res.json({ message: "Unenrolled successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
