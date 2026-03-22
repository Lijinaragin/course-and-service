const prisma = require("../prismaClient");
const bcrypt = require("bcrypt");

// GET own profile
exports.getProfile = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true, name: true, email: true, roleId: true, createdAt: true,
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

// UPDATE own profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, password } = req.body;
    const data = {};

    if (name) data.name = name;
    if (password) {
      if (password.length < 6)
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      data.password = await bcrypt.hash(password, 10);
    }

    const user = await prisma.user.update({
      where: { id: req.user.userId },
      data,
      select: { id: true, name: true, email: true, roleId: true },
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
