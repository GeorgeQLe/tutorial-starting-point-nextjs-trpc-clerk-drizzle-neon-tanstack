/**
 * =============================================================================
 * SIGN UP PAGE - Clerk Registration
 * =============================================================================
 *
 * WHY: New users need to create accounts. Clerk's SignUp component
 *      handles registration with the same ease as SignIn.
 *
 * WHAT: Uses Clerk's <SignUp /> component which provides:
 *       - OAuth registration
 *       - Email/password with verification
 *       - Custom fields (if configured)
 *       - Terms of service acceptance
 *
 * =============================================================================
 */

import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <SignUp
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
