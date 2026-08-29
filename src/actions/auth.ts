'use server';

import { prisma } from '@/lib/prisma';
import { hashPassword, comparePassword, signToken, setSessionCookie, clearSessionCookie, getSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function registerAction(formData: FormData) {
  try {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    if (!name || !email || !password || !confirmPassword) {
      return { error: 'All fields are required' };
    }

    if (password !== confirmPassword) {
      return { error: 'Passwords do not match' };
    }

    if (password.length < 6) {
      return { error: 'Password must be at least 6 characters long' };
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (existingUser) {
      return { error: 'User with this email already exists' };
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password: hashedPassword,
        role: 'USER',
        status: 'ACTIVE',
      },
    });

    const sessionPayload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      image: user.image,
    };

    const token = await signToken(sessionPayload);
    await setSessionCookie(token);

    revalidatePath('/');
    return { success: true, user: sessionPayload };
  } catch (err: any) {
    console.error('Register error:', err);
    if (err?.code === 'P1001' || err?.message?.includes('Can\'t reach database server') || process.env.DATABASE_URL?.includes('placeholder')) {
      return { error: 'Database connection failed. Please add your actual Neon DATABASE_URL in .env and run: npx prisma db push && npm run prisma:seed' };
    }
    return { error: 'Failed to create account. Please ensure your database is connected.' };
  }
}

export async function loginAction(formData: FormData) {
  try {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    if (!email || !password) {
      return { error: 'Email and password are required' };
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!user) {
      return { error: 'Invalid email or password' };
    }

    if (user.status === 'SUSPENDED') {
      return { error: 'Your account has been suspended. Please contact support.' };
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return { error: 'Invalid email or password' };
    }

    const sessionPayload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      image: user.image,
    };

    const token = await signToken(sessionPayload);
    await setSessionCookie(token);

    revalidatePath('/');
    return { success: true, user: sessionPayload };
  } catch (err: any) {
    console.error('Login error:', err);
    if (err?.code === 'P1001' || err?.message?.includes('Can\'t reach database server') || process.env.DATABASE_URL?.includes('placeholder')) {
      return { error: 'Database connection failed. Please add your actual Neon DATABASE_URL in .env and run: npx prisma db push && npm run prisma:seed' };
    }
    return { error: 'Authentication failed. Please check your database connection.' };
  }
}

export async function logoutAction() {
  await clearSessionCookie();
  revalidatePath('/');
  return { success: true };
}

export async function updateProfileAction(formData: FormData) {
  const session = await getSession();
  if (!session) return { error: 'Unauthorized' };

  const name = formData.get('name') as string;
  const image = formData.get('image') as string;

  if (!name || !name.trim()) return { error: 'Name is required' };

  try {
    const updated = await prisma.user.update({
      where: { id: session.id },
      data: {
        name: name.trim(),
        image: image || null,
      },
    });

    const token = await signToken({
      ...session,
      name: updated.name,
      image: updated.image,
    });
    await setSessionCookie(token);

    revalidatePath('/dashboard');
    revalidatePath('/dashboard/profile');
    return { success: true, user: updated };
  } catch (e) {
    return { error: 'Failed to update profile' };
  }
}
