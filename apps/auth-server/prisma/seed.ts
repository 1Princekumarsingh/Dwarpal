import { PrismaClient } from "@prisma/client";
import argon2 from "argon2";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seed...");

  // Create a test user
  const testUser = await prisma.user.upsert({
    where: { email: "test@example.com" },
    update: {},
    create: {
      email: "test@example.com",
      passwordHash: await argon2.hash("Password123!", {
        type: argon2.argon2id,
      }),
    },
  });

  console.log("Created test user:", testUser.email);

  // Create an OAuth client
  const clientSecret = "dwarpal-demo-secret-change-in-production";
  const clientSecretHash = await argon2.hash(clientSecret, {
    type: argon2.argon2id,
  });

  const demoClient = await prisma.oAuthClient.upsert({
    where: { clientId: "dwarpal-demo" },
    update: {},
    create: {
      clientId: "dwarpal-demo",
      clientSecretHash,
      name: "Dwarpal Demo Client",
      redirectUris: ["http://localhost:3000/callback"],
      allowedScopes: ["openid", "profile", "email"],
    },
  });

  console.log("Created OAuth client:", demoClient.name);
  console.log("  Client ID:", demoClient.clientId);
  console.log("  Client Secret:", clientSecret);
  console.log("  Redirect URIs:", demoClient.redirectUris);
  console.log("  Allowed Scopes:", demoClient.allowedScopes);

  console.log("\nDatabase seeded successfully!");
  console.log("\nTest credentials:");
  console.log("  Email: test@example.com");
  console.log("  Password: Password123!");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
