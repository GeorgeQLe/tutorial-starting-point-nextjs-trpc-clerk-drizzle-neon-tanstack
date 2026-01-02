/**
 * =============================================================================
 * USER ROUTER - tRPC Procedures with Clerk
 * =============================================================================
 *
 * WHY: Demonstrates tRPC patterns with Clerk authentication. Unlike NextAuth
 *      where user data is in our database, Clerk manages users in their cloud.
 *
 * WHAT: Procedures for user-related operations:
 *       - Get current user from Clerk
 *       - Get/create user profile in our database
 *       - Update profile
 *
 * KEY DIFFERENCE FROM NEXTAUTH:
 *   - User data comes from Clerk API, not our database
 *   - We store additional profile data locally (bio, preferences)
 *   - Use clerkClient or currentUser() to fetch user details
 *
 * FUTURE:
 *   - Set up Clerk webhooks to sync user data
 *   - Add user search functionality
 *   - Implement user preferences
 *
 * =============================================================================
 */

import { z } from "zod";
import { eq } from "drizzle-orm";
import { currentUser } from "@clerk/nextjs/server";
import { createTRPCRouter, publicProcedure, protectedProcedure } from "../init";
import { profiles } from "@/lib/db/schema";

export const userRouter = createTRPCRouter({
  /**
   * Get Current User
   * ----------------
   * WHY: Fetch the currently signed-in user's data from Clerk.
   *
   * WHAT: Uses Clerk's currentUser() to get user details.
   *       Returns null if not signed in.
   *
   * KEY DIFFERENCE FROM NEXTAUTH:
   *   - Calls Clerk API instead of querying our database
   *   - Returns Clerk user object (different shape)
   *
   * USAGE:
   *   const { data: user } = api.user.getMe.useQuery();
   */
  getMe: publicProcedure.query(async () => {
    const user = await currentUser();

    if (!user) {
      return null;
    }

    // Return relevant user fields from Clerk
    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName,
      email: user.primaryEmailAddress?.emailAddress,
      imageUrl: user.imageUrl,
      createdAt: user.createdAt,
    };
  }),

  /**
   * Get User Profile
   * ----------------
   * WHY: Get app-specific profile data stored in our database.
   *
   * WHAT: Fetches the profile linked to the current Clerk user.
   *       Creates a profile if one doesn't exist.
   *
   * PATTERN: Clerk manages auth, we manage app-specific data.
   */
  getProfile: protectedProcedure.query(async ({ ctx }) => {
    // Try to find existing profile
    let profile = await ctx.db.query.profiles.findFirst({
      where: eq(profiles.clerkUserId, ctx.auth.userId),
    });

    // Create profile if it doesn't exist
    if (!profile) {
      const [newProfile] = await ctx.db
        .insert(profiles)
        .values({
          clerkUserId: ctx.auth.userId,
        })
        .returning();
      profile = newProfile;
    }

    return profile;
  }),

  /**
   * Update Profile
   * --------------
   * WHY: Update app-specific profile data.
   *
   * WHAT: Updates fields like bio that we store locally.
   *       Clerk handles name/email/avatar updates via their UI.
   *
   * USAGE:
   *   const mutation = api.user.updateProfile.useMutation();
   *   mutation.mutate({ bio: "My new bio" });
   */
  updateProfile: protectedProcedure
    .input(
      z.object({
        bio: z.string().max(500, "Bio is too long").optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Ensure profile exists
      let profile = await ctx.db.query.profiles.findFirst({
        where: eq(profiles.clerkUserId, ctx.auth.userId),
      });

      if (!profile) {
        // Create profile with the update
        const [newProfile] = await ctx.db
          .insert(profiles)
          .values({
            clerkUserId: ctx.auth.userId,
            bio: input.bio,
          })
          .returning();
        return newProfile;
      }

      // Update existing profile
      const [updatedProfile] = await ctx.db
        .update(profiles)
        .set({
          bio: input.bio,
          updatedAt: new Date(),
        })
        .where(eq(profiles.clerkUserId, ctx.auth.userId))
        .returning();

      return updatedProfile;
    }),
});
