import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.user.deleteMany();

  // Create seed users
  const users = await prisma.user.createMany({
    data: [
      {
        email: 'john@example.com',
        name: 'John Doe',
        password: 'password123',
      },
      {
        email: 'jane@example.com',
        name: 'Jane Smith',
        password: 'password456',
      },
      {
        email: 'bob@example.com',
        name: 'Bob Johnson',
        password: 'password789',
      },
      {
        email: 'alice@example.com',
        name: 'Alice Brown',
        password: 'passwordabc',
      },
    ],
  });

  console.log(`Created ${users.count} users`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });