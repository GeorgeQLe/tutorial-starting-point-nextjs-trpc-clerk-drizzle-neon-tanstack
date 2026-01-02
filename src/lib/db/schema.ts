/**
 * =============================================================================
 * DATABASE SCHEMA - Drizzle ORM Table Definitions
 * =============================================================================
 *
 * WHY: The schema defines our database structure. With Clerk handling
 *      authentication, we DON'T need user/account/session tables here.
 *      Clerk manages all that in their cloud. Our database is purely for
 *      application-specific data.
 *
 * WHAT: This file defines application tables that reference Clerk user IDs.
 *       The clerkUserId field links our data to Clerk's user records.
 *
 * KEY DIFFERENCE FROM NEXTAUTH:
 *   - No users, accounts, sessions, or verificationTokens tables
 *   - User data lives in Clerk's cloud
 *   - We store clerkUserId (string) to link to Clerk users
 *   - To get user details, we call Clerk's API
 *
 * FUTURE:
 *   - Set up Clerk webhooks to sync user data locally
 *   - Add more application tables (posts, comments, etc.)
 *   - Consider caching Clerk user data for performance
 *
 * =============================================================================
 */

import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

/**
 * =============================================================================
 * EXAMPLE: USER PROFILES TABLE
 * =============================================================================
 *
 * WHY: While Clerk stores basic user info (name, email, avatar), you may want
 *      to store additional profile data specific to your application (bio,
 *      preferences, settings, etc.).
 *
 * WHAT: Links to Clerk via clerkUserId. Stores app-specific user data.
 *
 * PATTERN: The clerkUserId is a string matching Clerk's user.id format
 *          (e.g., "user_2NNEqL2nrIRdJ194ndJqAHwEfxC")
 *
 * =============================================================================
 */
export const profiles = pgTable("profile", {
  /**
   * Primary Key
   * -----------
   * WHY: Using our own ID allows us to have a consistent primary key format
   *      across all our tables.
   */
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),

  /**
   * Clerk User ID
   * -------------
   * WHY: Links this profile to a Clerk user. This is how we associate
   *      our application data with Clerk's authentication.
   *
   * WHAT: Clerk user IDs are strings like "user_2NNEqL2nrIRdJ194ndJqAHwEfxC"
   *
   * NOTE: We make this unique to ensure one profile per Clerk user.
   */
  clerkUserId: text("clerk_user_id").notNull().unique(),

  /**
   * Application-Specific Fields
   * ---------------------------
   * WHY: Store data that Clerk doesn't manage. Customize based on your needs.
   */
  bio: text("bio"),

  /**
   * Timestamps
   * ----------
   * WHY: Track when records are created and updated for auditing.
   */
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/**
 * =============================================================================
 * ADD YOUR APPLICATION TABLES BELOW
 * =============================================================================
 *
 * Examples of tables that reference Clerk users:
 *
 * export const posts = pgTable("post", {
 *   id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
 *   clerkUserId: text("clerk_user_id").notNull(), // Author's Clerk ID
 *   title: text("title").notNull(),
 *   content: text("content"),
 *   createdAt: timestamp("created_at").defaultNow().notNull(),
 * });
 *
 * export const comments = pgTable("comment", {
 *   id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
 *   clerkUserId: text("clerk_user_id").notNull(), // Commenter's Clerk ID
 *   postId: text("post_id").references(() => posts.id),
 *   content: text("content").notNull(),
 *   createdAt: timestamp("created_at").defaultNow().notNull(),
 * });
 *
 * =============================================================================
 */
