import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { MongoDBAdapter } from '@auth/mongodb-adapter';
import clientPromise from './mongodb';

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: MongoDBAdapter(clientPromise),
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    session({ session, user }) {
      session.user.role = (user as { role?: string }).role ?? 'user';
      return session;
    },
  },
  events: {
    async createUser({ user }) {
      const adminEmails = (process.env.ADMIN_EMAILS ?? '')
        .split(',')
        .map((e) => e.trim())
        .filter(Boolean);
      const role = adminEmails.includes(user.email ?? '') ? 'admin' : 'user';
      const client = await clientPromise;
      await client.db().collection('users').updateOne(
        { email: user.email },
        { $set: { role } }
      );
    },
  },
  pages: {
    signIn: '/api/auth/signin',
  },
});
