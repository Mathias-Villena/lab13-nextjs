// src/app/api/auth/[...nextauth]/route.tsx
import NextAuth from 'next-auth';
import type { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import GitHubProvider from 'next-auth/providers/github';
import CredentialsProvider from 'next-auth/providers/credentials';
import { findUserByEmail, verifyPassword, incrementFailedAttempt, resetFailedAttempts, isLocked, User } from '../../../../lib/auth';

export const authOptions: NextAuthOptions = {
  providers: [
    // OAuth providers - only add if credentials are available and not placeholders
    ...(process.env.GOOGLE_CLIENT_ID && 
        process.env.GOOGLE_CLIENT_SECRET && 
        !process.env.GOOGLE_CLIENT_SECRET.includes('TODO')
      ? [
        GoogleProvider({
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
      ]
      : []),
    ...(process.env.GITHUB_ID && 
        process.env.GITHUB_SECRET && 
        !process.env.GITHUB_SECRET.includes('TODO')
      ? [
        GitHubProvider({
          clientId: process.env.GITHUB_ID,
          clientSecret: process.env.GITHUB_SECRET,
        }),
      ]
      : []),

    // Credentials provider (email + password)
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text', placeholder: 'jsmith@example.com' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials: Record<string, string> | undefined) {
        if (!credentials?.email || !credentials?.password) return null;
        const user: User | undefined = await findUserByEmail(credentials.email);
        if (!user) return null;
        // Check lock
        if (isLocked(user)) {
          // Throwing an error makes NextAuth add ?error=CredentialsSignIn to the redirect
          throw new Error('Account locked. Try again later.');
        }
        const ok = await verifyPassword(user, credentials.password);
        if (!ok) {
          await incrementFailedAttempt(user);
          return null;
        }
        await resetFailedAttempts(user);
        // Return minimal user object
        const resultUser = { id: user.id, name: user.name, email: user.email };
        return resultUser;
      }
    })
  ],
  pages: {
    signIn: '/signin',
    // error page can remain default or point to a custom page
  }
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };