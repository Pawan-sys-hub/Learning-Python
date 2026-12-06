/**
 * Checks that the app can reach MySQL with the DATABASE_URL in .env.
 * Run with: npm run db:check
 *
 * It never prints the password. It only shows user, host, port and database name.
 */
import { Prisma, PrismaClient } from "@prisma/client";

// Node 20.12+ can read .env files itself, so we do not need the dotenv package.
try {
  process.loadEnvFile(".env");
} catch {
  // No .env file. We report this below in a friendly way.
}

const RED = "\x1b[31m";
const GREEN = "\x1b[32m";
const YELLOW = "\x1b[33m";
const RESET = "\x1b[0m";

function fail(title: string, ...tips: string[]): never {
  console.error(`\n${RED}✖ ${title}${RESET}`);
  for (const tip of tips) console.error(`  ${YELLOW}→${RESET} ${tip}`);
  console.error("");
  process.exit(1);
}

/** Turn a Prisma error into a short code we can explain. */
function classify(err: unknown): "unreachable" | "auth" | "no-database" | "other" {
  const code = err instanceof Prisma.PrismaClientInitializationError ? err.errorCode : undefined;
  const msg = err instanceof Error ? err.message : String(err);
  if (code === "P1001" || /can't reach database server/i.test(msg)) return "unreachable";
  if (code === "P1000" || /access denied|authentication/i.test(msg)) return "auth";
  if (code === "P1003" || /unknown database|does not exist/i.test(msg)) return "no-database";
  return "other";
}

/** Describe the URL without the password, so it is safe to print. */
function describeUrl(raw: string) {
  const url = new URL(raw);
  const db = url.pathname.replace(/^\//, "") || "(none)";
  return {
    user: decodeURIComponent(url.username),
    host: url.hostname,
    port: url.port || "3306",
    db,
  };
}

async function main() {
  const raw = process.env.DATABASE_URL;
  if (!raw) {
    fail(
      "DATABASE_URL is not set.",
      "Copy .env.example to .env:  cp .env.example .env",
      "Then put your real MySQL user and password in DATABASE_URL.",
    );
  }

  let info: ReturnType<typeof describeUrl>;
  try {
    info = describeUrl(raw);
  } catch {
    fail(
      "DATABASE_URL is not a valid URL.",
      "It should look like: mysql://USER:PASSWORD@localhost:3306/ai_engineering_academy",
      "If your password has special characters, URL-encode them (! → %21, @ → %40, # → %23, % → %25).",
    );
  }

  console.log(
    `Connecting to MySQL as "${info.user}" at ${info.host}:${info.port}, database "${info.db}"…`,
  );

  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    const rows = await prisma.$queryRaw<{ version: string }[]>`SELECT VERSION() AS version`;
    console.log(`${GREEN}✔ Connected. MySQL version ${rows[0]?.version ?? "unknown"}.${RESET}`);
  } catch (err) {
    switch (classify(err)) {
      case "unreachable":
        fail(
          `Cannot reach MySQL at ${info.host}:${info.port}.`,
          "Is MySQL running? Linux: sudo systemctl start mysql · Windows: start the MySQL80 service.",
          "Check the host and port in DATABASE_URL.",
        );
      case "auth":
        fail(
          `MySQL rejected the user "${info.user}" (wrong user or password).`,
          "Check the user and password in .env.",
          "URL-encode special characters in the password (! → %21, @ → %40, # → %23).",
        );
      case "no-database":
        fail(
          `The database "${info.db}" does not exist yet.`,
          `Create it in MySQL:  CREATE DATABASE ${info.db} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,
          "Or run `npm run db:migrate` in build-phase 2, which can create it for you.",
        );
      default:
        fail(
          "Could not connect to MySQL.",
          err instanceof Error ? err.message.split("\n").slice(-3).join(" ").trim() : String(err),
        );
    }
  } finally {
    await prisma.$disconnect();
  }
}

void main();
