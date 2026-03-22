require("dotenv/config");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  const role = await prisma.role.findUnique({ where: { name: "student" } });
  const result = await prisma.user.updateMany({
    where: { roleId: null },
    data: { roleId: role.id },
  });
  console.log(`✅ Fixed ${result.count} users with null roleId → student`);
}

main().finally(() => prisma.$disconnect());
