require("dotenv/config");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const roles = [
  { name: "super_admin", description: "Full system access, manages admins and roles" },
  { name: "admin",       description: "Manages users and courses" },
  { name: "instructor",  description: "Creates and manages own courses" },
  { name: "student",     description: "Browses and enrolls in courses" },
];

const defaultUsers = [
  { name: "Super Admin", email: "superadmin@example.com", password: "superadmin123", role: "super_admin" },
  { name: "Admin User",  email: "admin@example.com",      password: "admin123",      role: "admin" },
  { name: "Instructor",  email: "instructor@example.com", password: "instructor123", role: "instructor" },
  { name: "Student",     email: "student@example.com",    password: "student123",    role: "student" },
];

async function main() {
  // Seed roles
  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: { description: role.description },
      create: role,
    });
  }
  console.log("✅ Roles seeded:", roles.map((r) => r.name).join(", "));

  // Seed default users
  for (const u of defaultUsers) {
    const role = await prisma.role.findUnique({ where: { name: u.role } });
    const hashed = await bcrypt.hash(u.password, 10);
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: { name: u.name, email: u.email, password: hashed, roleId: role.id },
    });
    console.log(`✅ User seeded: ${u.email} (${u.role})`);
  }
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
