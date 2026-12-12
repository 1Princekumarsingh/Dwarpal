import { PrismaClient } from "@prisma/client";

/**
 * Singleton Prisma Client to prevent multiple database connections.
 * In development with hot reload, the existing instance is reused.
 */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

/**
 * Disconnect from database on graceful shutdown
 */
export async function disconnectPrisma() {
  await prisma.$disconnect();
}
