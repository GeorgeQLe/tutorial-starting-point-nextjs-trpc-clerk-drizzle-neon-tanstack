/**
 * =============================================================================
 * HEADER COMPONENT - Navigation with Clerk
 * =============================================================================
 *
 * WHY: Consistent header with auth status using Clerk's components.
 *
 * WHAT: Shows logo, and Clerk's UserButton or SignInButton.
 *
 * KEY DIFFERENCE FROM NEXTAUTH:
 *   - Uses Clerk components: <SignedIn>, <SignedOut>, <UserButton>
 *   - No useSession() hook needed
 *   - UserButton provides complete user menu (profile, sign out, etc.)
 *
 * =============================================================================
 */

import Link from "next/link";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";

export function Header() {
  return (
    <header className="border-b bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold">
          Next.js + Clerk
        </Link>

        {/* Auth Section */}
        <div className="flex items-center gap-4">
          {/**
           * SignedOut
           * ---------
           * WHY: Only render children when user is NOT signed in.
           *
           * WHAT: Shows sign-in button for unauthenticated users.
           */}
          <SignedOut>
            <SignInButton mode="modal">
              <button className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                Sign in
              </button>
            </SignInButton>
          </SignedOut>

          {/**
           * SignedIn
           * --------
           * WHY: Only render children when user IS signed in.
           *
           * WHAT: Shows UserButton with dropdown menu.
           */}
          <SignedIn>
            {/**
             * UserButton
             * ----------
             * WHY: Pre-built component with user avatar and dropdown menu.
             *
             * WHAT: Provides:
             *   - User avatar
             *   - Profile management
             *   - Sign out
             *   - Switch accounts (if enabled)
             *
             * CUSTOMIZATION:
             *   - afterSignOutUrl: Where to redirect after sign out
             *   - appearance: Styling options
             *   - userProfileMode: "modal" or "navigation"
             */}
            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  avatarBox: "h-8 w-8",
                },
              }}
            />
          </SignedIn>
        </div>
      </div>
    </header>
  );
}
