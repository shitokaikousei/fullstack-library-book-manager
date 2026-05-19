/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL as string,
});
const prisma = new PrismaClient({ adapter });
const scryptAsync = promisify(scrypt);

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;

  return `${salt}:${derivedKey.toString("hex")}`;
}

async function main() {
  const userPassword = await hashPassword("user123");
  const adminPassword = await hashPassword("admin123");

  const user = await prisma.user.upsert({
    where: { username: "user1" },
    update: {
      password: userPassword,
    },
    create: {
      username: "user1",
      password: userPassword,
    },
  });

  const admin = await prisma.admin.upsert({
    where: { username: "admin1" },
    update: {
      password: adminPassword,
    },
    create: {
      username: "admin1",
      password: adminPassword,
    },
  });

  const book1 = await prisma.book.upsert({
    where: { title: "Prisma Adds Support for MongoDB" },
    update: {},
    create: {
      title: "Prisma Adds Support for MongoDB",
      subtitle:
        "Support for MongoDB has been one of the most requested features",
      published: false,
    },
  });

  const book2 = await prisma.book.upsert({
    where: { title: "What's new in Prisma? (Q1/22)" },
    update: {},
    create: {
      title: "What's new in Prisma? (Q1/22)",
      subtitle: "Our engineers have been working hard",
      published: true,
    },
  });

  const book3 = await prisma.book.upsert({
    where: { title: "Toll ein anderer machts" },
    update: {},
    create: {
      title: "Toll ein anderer machts",
      subtitle: "Ein super Team",
      published: true,
    },
  });

  const book4 = await prisma.book.upsert({
    where: { title: "Clean Code" },
    update: {},
    create: {
      title: "Clean Code",
      subtitle: "A handbook of agile software craftsmanship",
      published: true,
    },
  });

  const book5 = await prisma.book.upsert({
    where: { title: "The Pragmatic Programmer" },
    update: {},
    create: {
      title: "The Pragmatic Programmer",
      subtitle: "Your journey to mastery",
      published: true,
    },
  });

  const book6 = await prisma.book.upsert({
    where: { title: "Refactoring" },
    update: {},
    create: {
      title: "Refactoring",
      subtitle: "Improving the design of existing code",
      published: true,
    },
  });

  const book7 = await prisma.book.upsert({
    where: { title: "Design Patterns" },
    update: {},
    create: {
      title: "Design Patterns",
      subtitle: "Elements of reusable object-oriented software",
      published: true,
    },
  });

  const book8 = await prisma.book.upsert({
    where: { title: "Domain-Driven Design" },
    update: {},
    create: {
      title: "Domain-Driven Design",
      subtitle: "Tackling complexity in the heart of software",
      published: true,
    },
  });

  const book9 = await prisma.book.upsert({
    where: { title: "Effective TypeScript" },
    update: {},
    create: {
      title: "Effective TypeScript",
      subtitle: "62 specific ways to improve your TypeScript",
      published: true,
    },
  });

  const book10 = await prisma.book.upsert({
    where: { title: "You Don't Know JS Yet" },
    update: {},
    create: {
      title: "You Don't Know JS Yet",
      subtitle: "Get started with the deeper parts of JavaScript",
      published: true,
    },
  });

  const book11 = await prisma.book.upsert({
    where: { title: "Node.js Design Patterns" },
    update: {},
    create: {
      title: "Node.js Design Patterns",
      subtitle: "Design and implement production-grade Node.js applications",
      published: true,
    },
  });

  const book12 = await prisma.book.upsert({
    where: { title: "Learning SQL" },
    update: {},
    create: {
      title: "Learning SQL",
      subtitle: "Generate, manipulate, and retrieve data",
      published: true,
    },
  });

  const book13 = await prisma.book.upsert({
    where: { title: "Database Internals" },
    update: {},
    create: {
      title: "Database Internals",
      subtitle: "A deep dive into how distributed data systems work",
      published: true,
    },
  });

  const book14 = await prisma.book.upsert({
    where: { title: "System Design Interview" },
    update: {},
    create: {
      title: "System Design Interview",
      subtitle: "An insider's guide to scalable architecture",
      published: true,
    },
  });

  const book15 = await prisma.book.upsert({
    where: { title: "Building Microservices" },
    update: {},
    create: {
      title: "Building Microservices",
      subtitle: "Designing fine-grained systems",
      published: true,
    },
  });

  const book16 = await prisma.book.upsert({
    where: { title: "Release It!" },
    update: {},
    create: {
      title: "Release It!",
      subtitle: "Design and deploy production-ready software",
      published: true,
    },
  });

  const book17 = await prisma.book.upsert({
    where: { title: "Continuous Delivery" },
    update: {},
    create: {
      title: "Continuous Delivery",
      subtitle: "Reliable software releases through build and test automation",
      published: true,
    },
  });

  const book18 = await prisma.book.upsert({
    where: { title: "Test-Driven Development" },
    update: {},
    create: {
      title: "Test-Driven Development",
      subtitle: "By example",
      published: true,
    },
  });

  const book19 = await prisma.book.upsert({
    where: { title: "Working Effectively with Legacy Code" },
    update: {},
    create: {
      title: "Working Effectively with Legacy Code",
      subtitle: "Techniques for changing software safely",
      published: true,
    },
  });

  const book20 = await prisma.book.upsert({
    where: { title: "Patterns of Enterprise Application Architecture" },
    update: {},
    create: {
      title: "Patterns of Enterprise Application Architecture",
      subtitle: "Cataloging common enterprise software patterns",
      published: true,
    },
  });

  const book21 = await prisma.book.upsert({
    where: { title: "The Mythical Man-Month" },
    update: {},
    create: {
      title: "The Mythical Man-Month",
      subtitle: "Essays on software engineering",
      published: true,
    },
  });

  const book22 = await prisma.book.upsert({
    where: { title: "Structure and Interpretation of Computer Programs" },
    update: {},
    create: {
      title: "Structure and Interpretation of Computer Programs",
      subtitle: "Building abstractions with procedures and data",
      published: true,
    },
  });

  const book23 = await prisma.book.upsert({
    where: { title: "Introduction to Algorithms" },
    update: {},
    create: {
      title: "Introduction to Algorithms",
      subtitle: "A comprehensive guide to algorithms and data structures",
      published: true,
    },
  });

  const books = [
    book1,
    book2,
    book3,
    book4,
    book5,
    book6,
    book7,
    book8,
    book9,
    book10,
    book11,
    book12,
    book13,
    book14,
    book15,
    book16,
    book17,
    book18,
    book19,
    book20,
    book21,
    book22,
    book23,
  ];

  const bookstoreData = [
    {
      name: "Gut Bookstore",
      bookIndexes: [0, 3, 4, 6, 8, 9, 11, 13, 15, 17, 19, 21],
    },
    {
      name: "Bibliothek",
      bookIndexes: [1, 2, 5, 7, 10, 12, 14, 16, 18, 20, 22],
    },
    {
      name: "Big Books",
      bookIndexes: [0, 4, 5, 7, 8, 10, 11, 12, 13, 14, 18, 20, 21, 22],
    },
    {
      name: "Amazon Books",
      bookIndexes: [1, 3, 6, 8, 9, 10, 12, 15, 16, 17, 19, 21, 22],
    },
  ];

  const bookstores = await Promise.all(
    bookstoreData.map((bookstore) =>
      prisma.bookstore.upsert({
        where: { name: bookstore.name },
        update: {
          books: {
            set: bookstore.bookIndexes.map((index) => ({
              id: books[index].id,
            })),
          },
        },
        create: {
          name: bookstore.name,
          books: {
            connect: bookstore.bookIndexes.map((index) => ({
              id: books[index].id,
            })),
          },
        },
        include: {
          books: true,
        },
      }),
    ),
  );

  console.log({
    user,
    admin,
    books,
    bookstores,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    // close Prisma Client at the end
    await prisma.$disconnect();
  });
