'use server';
import { db } from '@/lib/db';
import { currentUser } from '@clerk/nextjs/server';
import { success } from 'zod';

export const onboardUser = async () => {
  try {
    const user = await currentUser();
    if (!user) {
      return {
        success: false,
        error: 'No user found',
      };
    }

    const email = user.primaryEmailAddress?.emailAddress || user.emailAddresses[0]?.emailAddress;
    if (!email) {
      return {
        success: false,
        error: 'No email found for authenticated user',
      };
    }

    const name =
      [user.firstName, user.lastName].filter(Boolean).join(' ') ||
      user.username ||
      email.split('@')[0];

    const onboardedUser = await db.user.upsert({
      where: {
        clerkId: user.id,
      },
      // update works when record found - create ignored
      update: {
        name,
        firstName: user.firstName || null,
        lastName: user.lastName || null,
        imageUrl: user.imageUrl || null,
        email,
      },
      //   create works when record not found
      create: {
        clerkId: user.id,
        name,
        firstName: user.firstName || null,
        lastName: user.lastName || null,
        imageUrl: user.imageUrl || null,
        email,
      },
    });
    return {
      success: true,
      message: 'User onboarded successfully',
      data: onboardedUser,
    };
  } catch (error) {
    console.log('Error onboarding user', error);
    return {
      success: false,
      error: 'Failed to onboard user',
    };
  }
};

export const currentUserRole = async () => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, error: 'Mo authenticated user found' };
    }
    const { id } = user;
    const userRole = await db.user.findUnique({
      where: {
        clerkId: id,
      },
      select: {
        role: true,
      },
    });
    return userRole.role;
  } catch (error) {
    console.log('Error fetchign user role');
    return {
      success: false,
      error: 'Cannot fetch user role',
    };
  }
};
export const getCurrentUser = async () => {
  const user = await currentUser();
  const dbUser = await db.user.findUnique({
    where: {
      clerkId: user.id,
    },
    select: {
      id: true,
    },
  });
  return dbUser;
};
