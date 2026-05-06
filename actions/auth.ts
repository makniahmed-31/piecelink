'use server';

import { signIn } from '@/lib/auth';
import clientPromise from '@/lib/mongodb';
import bcrypt from 'bcryptjs';
import { AuthError } from 'next-auth';

export async function googleSignIn(callbackUrl: string = '/') {
  await signIn('google', { redirectTo: callbackUrl });
}

export async function credentialsSignIn(
  _prev: { error?: string } | null,
  formData: FormData
) {
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: (formData.get('callbackUrl') as string) || '/',
    });
  } catch (e) {
    if (e instanceof AuthError) {
      return { error: 'Invalid email or password.' };
    }
    throw e;
  }
  return null;
}

export async function registerUser(
  _prev: { error?: string; success?: boolean } | null,
  formData: FormData
) {
  const name = (formData.get('name') as string)?.trim();
  const email = (formData.get('email') as string)?.trim().toLowerCase();
  const password = formData.get('password') as string;
  const confirm = formData.get('confirm') as string;

  if (!name || !email || !password) return { error: 'All fields are required.' };
  if (password.length < 6) return { error: 'Password must be at least 6 characters.' };
  if (password !== confirm) return { error: 'Passwords do not match.' };

  const client = await clientPromise;
  const db = client.db();

  const existing = await db.collection('users').findOne({ email });
  if (existing) return { error: 'An account with this email already exists.' };

  const adminEmails = (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean);
  const role = adminEmails.includes(email) ? 'admin' : 'user';

  const hashed = await bcrypt.hash(password, 10);
  await db.collection('users').insertOne({
    name,
    email,
    password: hashed,
    role,
    emailVerified: null,
    createdAt: new Date(),
  });

  return { success: true };
}
