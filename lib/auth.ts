import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import Credentials from 'next-auth/providers/credentials';
import { MongoDBAdapter } from '@auth/mongodb-adapter';
import clientPromise from './mongodb';
import bcrypt from 'bcryptjs';

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: MongoDBAdapter(clientPromise),
  session: { strategy: 'jwt' },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const client = await clientPromise;
        const user = await client
          .db()
          .collection('users')
          .findOne({ email: credentials.email as string });
        if (!user || !user.password) return null;
        const valid = await bcrypt.compare(
          credentials.password as string,
          user.password as string
        );
        if (!valid) return null;
        return {
          id: user._id.toString(),
          email: user.email as string,
          name: user.name as string,
          image: (user.image as string) ?? null,
          role: (user.role as string) ?? 'user',
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role ?? 'user';
      }
      if (!token.role && token.email) {
        const client = await clientPromise;
        const dbUser = await client
          .db()
          .collection('users')
          .findOne({ email: token.email as string });
        token.role = (dbUser?.role as string) ?? 'user';
      }
      return token;
    },
    session({ session, token }) {
      session.user.role = (token.role as string) ?? 'user';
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
      await client
        .db()
        .collection('users')
        .updateOne({ email: user.email }, { $set: { role } });
    },
  },
  pages: {
    signIn: '/auth/signin',
  },
});
