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
   * Add routers here:
   * user: userRouter,
   * posts: postsRouter,
   */
});

export type AppRouter = typeof appRouter;
