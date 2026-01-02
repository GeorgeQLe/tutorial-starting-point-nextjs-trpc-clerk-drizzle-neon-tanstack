/**
 * =============================================================================
 * ROOT APP ROUTER - tRPC Router Composition
 * =============================================================================
 *
 * WHY: Combines all feature routers into a single typed router.
 *
 * WHAT: The entry point for all tRPC procedures.
 *
 * =============================================================================
 */

import { createTRPCRouter, publicProcedure } from "../init";
import { userRouter } from "./user";

export const appRouter = createTRPCRouter({
  /**
   * Health Check
   * ------------
   * WHY: Simple endpoint to verify the API is working.
   */
  health: publicProcedure.query(() => {
    return { status: "ok", timestamp: new Date() };
  }),

  /**
   * User Router
   * -----------
   * WHY: User-related operations with Clerk integration.
   */
  user: userRouter,

  /**
   * Add more routers here:
   * posts: postsRouter,
   */
});

export type AppRouter = typeof appRouter;
