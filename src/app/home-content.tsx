/**
 * =============================================================================
 * HOME CONTENT - Client-Side with Clerk Hooks
 * =============================================================================
 *
 * WHY: Interactive content using Clerk hooks and tRPC.
 *
 * WHAT: Demonstrates useUser() hook and tRPC queries.
 *
 * KEY DIFFERENCE FROM NEXTAUTH:
 *   - Uses useUser() instead of useSession()
 *   - Clerk user object has different shape
 *
 * =============================================================================
 */

"use client";

import { useUser, SignedIn, SignedOut } from "@clerk/nextjs";
import { api } from "@/trpc/client";

export function HomeContent() {
  /**
   * Clerk User Hook
   * ---------------
   * WHY: Get current user on the client for reactive updates.
   *
   * WHAT: Returns { user, isLoaded, isSignedIn }.
   *
   * KEY DIFFERENCE FROM NEXTAUTH:
   *   - useUser() instead of useSession()
   *   - Different return shape and user object
   */
  const { user, isLoaded } = useUser();

  /**
   * tRPC Query
   * ----------
   * WHY: Fetch user data via tRPC for demonstration.
   */
  const { data: clerkUser, isLoading } = api.user.getMe.useQuery(undefined, {
    enabled: isLoaded && !!user,
  });

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Client-Side Demo</h2>
        <p className="text-muted-foreground">
          Interactive content using Clerk hooks and tRPC.
        </p>
      </div>

      {/* Show different content based on auth state */}
      <SignedOut>
        <div className="rounded-lg border bg-card p-6">
          <p className="text-muted-foreground">
            Sign in to see client-side tRPC queries and Clerk user data.
          </p>
        </div>
      </SignedOut>

      <SignedIn>
        <div className="rounded-lg border bg-card p-6">
          <h3 className="mb-4 font-semibold">Your Clerk User Data (via tRPC)</h3>

          {isLoading || !isLoaded ? (
            <div className="space-y-2">
              <div className="h-4 w-32 animate-pulse rounded bg-muted" />
              <div className="h-4 w-48 animate-pulse rounded bg-muted" />
            </div>
          ) : clerkUser ? (
            <dl className="space-y-2">
              <div>
                <dt className="text-sm font-medium text-muted-foreground">
                  Clerk User ID
                </dt>
                <dd className="font-mono text-sm">{clerkUser.id}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">
                  Full Name
                </dt>
                <dd>{clerkUser.fullName ?? "Not set"}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">
                  Email
                </dt>
                <dd>{clerkUser.email ?? "Not set"}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-muted-foreground">No user data found.</p>
          )}
        </div>

        {/* Tech Stack */}
        <div className="rounded-lg border bg-card p-6">
          <h3 className="mb-4 font-semibold">Tech Stack</h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {[
              { name: "Next.js 15", desc: "React framework with App Router" },
              { name: "tRPC", desc: "End-to-end type-safe APIs" },
              { name: "Clerk", desc: "Managed authentication" },
              { name: "Drizzle ORM", desc: "Type-safe database access" },
              { name: "Neon", desc: "Serverless Postgres" },
              { name: "TanStack Query", desc: "Data fetching and caching" },
              { name: "Tailwind CSS", desc: "Utility-first styling" },
              { name: "shadcn/ui", desc: "UI components" },
            ].map((tech) => (
              <li key={tech.name} className="flex items-start gap-2">
                <span className="font-medium">{tech.name}</span>
                <span className="text-muted-foreground">- {tech.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </SignedIn>
    </section>
  );
}
