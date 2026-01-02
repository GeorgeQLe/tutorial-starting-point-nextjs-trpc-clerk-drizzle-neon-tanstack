/**
 * =============================================================================
 * DRIZZLE KIT CONFIGURATION
 * =============================================================================
 *
 * WHY: Drizzle Kit handles database migrations and provides a visual studio.
 *
 * WHAT: Configuration for drizzle-kit commands:
 *       - npm run db:push    → Push schema changes directly
 *       - npm run db:generate → Generate migration files
 *       - npm run db:migrate  → Run migrations
 *       - npm run db:studio   → Visual database browser
 *
 * =============================================================================
 */

import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  verbose: true,
  strict: true,
});
