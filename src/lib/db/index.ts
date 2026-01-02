/**
 * =============================================================================
 * DATABASE CONNECTION - Drizzle ORM with Neon Postgres
 * =============================================================================
 *
 * WHY: Centralized database connection for the application. With Clerk,
 *      this database is for application data only - user authentication
 *      is handled entirely by Clerk's cloud.
 *
 * WHAT: Creates a Drizzle ORM instance connected to Neon Postgres using
 *       the serverless driver (HTTP-based, works in edge runtimes).
 *
 * FUTURE:
 *   - Add connection retry logic
 *   - Implement query logging for debugging
 *   - Consider read replicas for scaling
 *
 * =============================================================================
 */

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

/**
 * Create Neon SQL client
 * ----------------------
 * WHY: Neon's serverless driver uses HTTP, perfect for serverless
 *      environments where persistent connections don't work.
 */
const sql = neon(process.env.DATABASE_URL!);

/**
 * Drizzle ORM Instance
 * --------------------
 * WHY: Drizzle provides type-safe database operations with full
 *      TypeScript IntelliSense.
 *
 * USAGE:
 *   import { db } from "@/lib/db";
 *   const profiles = await db.select().from(schema.profiles);
 */
export const db = drizzle(sql, { schema });

/**
 * Re-export schema for convenience
 */
export * from "./schema";
