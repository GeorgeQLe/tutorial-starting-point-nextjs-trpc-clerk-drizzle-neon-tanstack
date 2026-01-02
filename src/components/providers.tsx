/**
 * =============================================================================
 * APPLICATION PROVIDERS - Context Providers Composition
 * =============================================================================
 *
 * WHY: React applications need context providers for auth and data fetching.
 *      Combining them in a single component keeps the layout clean.
 *
 * WHAT: Wraps children with:
 *       - ClerkProvider: Clerk authentication context
 *       - TRPCProvider: tRPC + TanStack Query for data fetching
 *
 * KEY DIFFERENCE FROM NEXTAUTH:
 *   - Uses ClerkProvider instead of SessionProvider
 *   - ClerkProvider comes from @clerk/nextjs
 *   - No need to pass session prop
 *
 * FUTURE:
 *   - Add ThemeProvider for dark mode
 *   - Add ToastProvider for notifications
 *
 * =============================================================================
 */

"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { TRPCProvider } from "@/trpc/client";

interface ProvidersProps {
  children: React.ReactNode;
}

/**
 * Providers Component
 * -------------------
 * WHY: Single component that applies all context providers.
 *
 * WHAT: Wraps children with ClerkProvider and TRPCProvider.
 *
 * ORDER: ClerkProvider should wrap TRPCProvider because tRPC
 *        context uses Clerk's auth().
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <ClerkProvider>
      {/**
       * ClerkProvider
       * -------------
       * WHY: Provides Clerk auth context throughout the app.
       *      Enables useAuth(), useUser(), <SignedIn>, <SignedOut>, etc.
       *
       * NOTE: Unlike NextAuth's SessionProvider, no props needed.
       *       Clerk reads config from environment variables.
       */}
      <TRPCProvider>
        {/**
         * TRPCProvider
         * ------------
         * WHY: Provides tRPC client and QueryClient.
         *      Enables api.*.useQuery() hooks.
         */}
        {children}
      </TRPCProvider>
    </ClerkProvider>
  );
}
