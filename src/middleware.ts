/**
 * =============================================================================
 * CLERK MIDDLEWARE - Authentication and Route Protection
 * =============================================================================
 *
 * WHY: Clerk's middleware runs on every request, checking authentication
 *      status and protecting routes. It's simpler than NextAuth middleware
 *      because Clerk provides a pre-built solution.
 *
 * WHAT: Uses clerkMiddleware() which:
 *       - Attaches auth state to requests (available via auth())
 *       - Protects routes defined in the matcher
 *       - Handles session tokens automatically
 *
 * KEY DIFFERENCE FROM NEXTAUTH:
 *   - Uses Clerk's clerkMiddleware() instead of NextAuth's auth()
 *   - Route protection via createRouteMatcher helper
 *   - No custom session handling needed
 *
 * FUTURE:
 *   - Add organization-based route protection
 *   - Implement role-based access control
 *   - Add custom claims validation
 *
 * =============================================================================
 */

import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

/**
 * Route Matchers
 * --------------
 * WHY: Define which routes require authentication. Clerk provides
 *      createRouteMatcher for clean route pattern matching.
 *
 * WHAT: Returns true if the current route matches the pattern.
 */

/**
 * Public Routes
 * -------------
 * WHY: Some routes should be accessible without authentication
 *      (landing page, marketing pages, etc.)
 *
 * WHAT: Routes that don't require sign-in.
 */
const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/trpc(.*)", // Allow tRPC public procedures
]);

/**
 * Clerk Middleware
 * ----------------
 * WHY: The main middleware that handles authentication for all routes.
 *
 * WHAT: Checks if route is public, if not, requires authentication.
 *       Uses auth.protect() to enforce sign-in for protected routes.
 *
 * PATTERN:
 *   - If route is public → allow through
 *   - If route is protected → require auth (redirects to sign-in if not)
 */
export default clerkMiddleware(async (auth, req) => {
  // If it's not a public route, require authentication
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
});

/**
 * Matcher Configuration
 * ---------------------
 * WHY: Performance optimization - only run middleware on routes that need it.
 *
 * WHAT: Excludes static files, images, and Next.js internals.
 *
 * NOTE: This is Clerk's recommended matcher pattern.
 */
export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
