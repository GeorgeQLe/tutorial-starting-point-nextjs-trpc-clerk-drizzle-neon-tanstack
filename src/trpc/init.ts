/**
 * =============================================================================
 * tRPC INITIALIZATION - Core Setup with Clerk Auth
 * =============================================================================
 *
 * WHY: tRPC provides end-to-end type safety. This file sets up the
 *      tRPC infrastructure with Clerk authentication context.
 *
 * WHAT: Creates tRPC instance with:
 *       - Context including Clerk auth and database
 *       - Public and protected procedures
 *       - Superjson transformer for complex types
 *
 * KEY DIFFERENCE FROM NEXTAUTH:
 *   - Uses Clerk's auth() from @clerk/nextjs/server
 *   - Auth object has userId, sessionId, etc. (different shape)
 *   - No session.user pattern - just auth.userId
 *
 * FUTURE:
 *   - Add rate limiting middleware
 *   - Implement request logging
 *   - Add organization-based procedures
 *
 * =============================================================================
 */

import { initTRPC, TRPCError } from "@trpc/server";
import { auth } from "@clerk/nextjs/server";
import superjson from "superjson";
import { db } from "@/lib/db";

/**
 * =============================================================================
 * CONTEXT CREATION
 * =============================================================================
 */

/**
 * Create Context
 * --------------
 * WHY: Each tRPC request needs context with auth state and database access.
 *
 * WHAT: Returns Clerk auth object and Drizzle database client.
 *
 * NOTE: Clerk's auth() returns { userId, sessionId, ... } - different from
 *       NextAuth's { user: { id, name, email } } pattern.
 */
export const createTRPCContext = async () => {
  const authObject = await auth();

  return {
    auth: authObject,
    db,
  };
};

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;

/**
 * =============================================================================
 * tRPC INITIALIZATION
 * =============================================================================
 */

const t = initTRPC.context<Context>().create({
  transformer: superjson,
});

/**
 * =============================================================================
 * PROCEDURE BUILDERS
 * =============================================================================
 */

export const createTRPCRouter = t.router;

/**
 * Public Procedure
 * ----------------
 * WHY: Some operations don't require authentication.
 *
 * WHAT: Base procedure with no auth requirement.
 *       Context still includes auth (may have null userId).
 */
export const publicProcedure = t.procedure;

/**
 * Protected Procedure
 * -------------------
 * WHY: Most data operations require authentication.
 *
 * WHAT: Procedure that throws UNAUTHORIZED if not signed in.
 *       Context is narrowed to guarantee userId exists.
 *
 * KEY DIFFERENCE FROM NEXTAUTH:
 *   - Check auth.userId instead of session?.user
 *   - Clerk auth object has different shape
 *
 * USAGE:
 *   protectedProcedure.query(({ ctx }) => {
 *     // ctx.auth.userId is guaranteed to exist
 *     return ctx.auth.userId;
 *   });
 */
export const protectedProcedure = t.procedure.use(async ({ ctx, next }) => {
  if (!ctx.auth.userId) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "You must be signed in to access this resource",
    });
  }

  return next({
    ctx: {
      ...ctx,
      // Narrow the type - userId is guaranteed
      auth: ctx.auth as typeof ctx.auth & { userId: string },
    },
  });
});
