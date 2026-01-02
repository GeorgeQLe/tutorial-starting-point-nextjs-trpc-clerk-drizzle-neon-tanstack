/**
 * =============================================================================
 * SIGN IN PAGE - Clerk Authentication
 * =============================================================================
 *
 * WHY: Users need a way to sign in. Clerk provides pre-built, customizable
 *      authentication components that handle all the complexity.
 *
 * WHAT: Uses Clerk's <SignIn /> component which provides:
 *       - OAuth buttons (Google, GitHub, etc. - configured in Clerk dashboard)
 *       - Email/password sign in
 *       - Magic link sign in
 *       - Multi-factor authentication
 *       - All configured in Clerk dashboard, no code changes needed
 *
 * KEY DIFFERENCE FROM NEXTAUTH:
 *   - No custom form or OAuth button code needed
 *   - Clerk handles everything: UI, validation, errors
 *   - Configure providers in Clerk dashboard, not code
 *   - Consistent UI across sign-in, sign-up, user profile
 *
 * ROUTE: [[...sign-in]] is a catch-all that handles:
 *   - /sign-in
 *   - /sign-in/factor-one (MFA)
 *   - /sign-in/factor-two
 *   - etc.
 *
 * FUTURE:
 *   - Customize appearance with Clerk themes
 *   - Add custom branding
 *   - Configure social connections in dashboard
 *
 * =============================================================================
 */

import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      {/**
       * Clerk SignIn Component
       * ----------------------
       * WHY: Pre-built component handles all auth flows.
       *
       * WHAT: Renders sign-in form based on Clerk dashboard config.
       *       Supports OAuth, email/password, magic links, MFA.
       *
       * CUSTOMIZATION:
       *   - appearance prop for styling
       *   - redirectUrl for post-sign-in redirect
       *   - Configure providers in Clerk dashboard
       */}
      <SignIn
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "shadow-lg",
          },
        }}
      />
    </main>
  );
}
