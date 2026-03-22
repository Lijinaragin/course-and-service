const prisma = require("../prismaClient");

// Usage: checkRole(["super_admin", "admin"])
module.exports = (allowedRoles) => {
  return async (req, res, next) => {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.user.userId },
        include: { role: true },
      });

      if (!user || !user.role)
        return res.status(403).json({ message: "Access denied: no role assigned" });

      if (!allowedRoles.includes(user.role.name))
        return res.status(403).json({ message: `Access denied: requires ${allowedRoles.join(" or ")}` });

      req.userRole = user.role.name;
      next();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
};
