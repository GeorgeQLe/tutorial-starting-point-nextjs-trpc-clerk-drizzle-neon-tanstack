/**
 * =============================================================================
 * HOME PAGE - Landing and Dashboard with Clerk
 * =============================================================================
 *
 * WHY: Demonstrates Clerk auth state and tRPC integration.
 *
 * WHAT: Shows welcome message, server-side tRPC call, and client content.
 *
 * =============================================================================
 */

import { currentUser } from "@clerk/nextjs/server";
import { Header } from "@/components/header";
import { api, HydrateClient } from "@/trpc/server";
import { HomeContent } from "./home-content";

export default async function HomePage() {
  /**
   * Server-side User
   * ----------------
   * WHY: Get current user on the server for personalization.
   *
   * WHAT: Uses Clerk's currentUser() which returns full user object.
   *
   * KEY DIFFERENCE FROM NEXTAUTH:
   *   - currentUser() instead of auth()
   *   - Returns Clerk user object, not session
   */
  const user = await currentUser();

  /**
   * Server-side tRPC
   * ----------------
   * WHY: Fetch data before render for instant display.
   */
  const serverCaller = await api();
  const healthCheck = await serverCaller.health();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <HydrateClient>
        <main className="container mx-auto px-4 py-8">
          {/* Welcome Section */}
          <section className="mb-8">
            <h1 className="text-4xl font-bold tracking-tight">
              {user
                ? `Welcome back, ${user.firstName ?? "User"}!`
                : "Welcome to Next.js + Clerk Starter"}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              {user
                ? "Here's what's happening with your account."
                : "A modern full-stack starter with managed authentication."}
            </p>
          </section>

          {/* Server Data Demo */}
          <section className="mb-8 rounded-lg border bg-card p-6">
            <h2 className="mb-4 text-xl font-semibold">
              Server-Side tRPC Demo
            </h2>
            <p className="text-muted-foreground">
              Data fetched on the server before page rendered:
            </p>
            <pre className="mt-4 overflow-x-auto rounded bg-muted p-4 text-sm">
              {JSON.stringify(healthCheck, null, 2)}
            </pre>
          </section>

          {/* Client Content */}
          <HomeContent />
        </main>
      </HydrateClient>
    </div>
  );
}
