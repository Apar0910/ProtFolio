import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';
import bcrypt from 'bcryptjs';

// Syntactically valid Bcrypt dummy hash to prevent timing attacks on email mismatch
const DUMMY_HASH = '$2a$12$Lyyh2uW5UvI/b.Y7P4.r6uD4F8gL5Vj5B9N7YnU2T1t3TzWzLzV7O';

export const { auth, handlers, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminHash = process.env.ADMIN_PASSWORD_HASH;

        if (!adminEmail || !adminHash) {
          console.error('❌ [AuRoneX] ADMIN_EMAIL or ADMIN_PASSWORD_HASH environment variables are missing.');
          return null;
        }

        const inputEmail = credentials?.email as string;
        const inputPassword = credentials?.password as string;

        if (!inputEmail || !inputPassword) {
          return null;
        }

        // Email check
        if (inputEmail.toLowerCase() === adminEmail.toLowerCase()) {
          // Verify password hash
          const isValid = bcrypt.compareSync(inputPassword, adminHash);
          if (isValid) {
            return {
              id: 'admin',
              email: adminEmail,
              name: 'Admin',
            };
          }
        } else {
          // Dummy bcrypt check on email mismatch to match processing latency (timing attack protection)
          bcrypt.compareSync(inputPassword, DUMMY_HASH);
        }

        return null;
      },
    }),
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours absolute cookie lifespan
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'credentials') {
        return true;
      }

      if (account?.provider === 'google') {
        const adminEmail = process.env.ADMIN_EMAIL;
        if (!adminEmail) {
          console.error('❌ [AuRoneX] ADMIN_EMAIL environment variable is missing.');
          return false;
        }

        if (user.email && user.email.toLowerCase() === adminEmail.toLowerCase()) {
          return true; // Authorized
        }

        console.warn(`🛑 [AuRoneX] Unauthorized Google OAuth login attempt from: ${user.email}`);
        return false; // Access Denied
      }

      return false;
    },
    async jwt({ token, user }) {
      if (user) {
        token.email = user.email;
        // Record absolute issuance & expiration times (24 hours absolute)
        token.absoluteExpires = Math.floor(Date.now() / 1000) + 24 * 60 * 60;
      }
      
      // Enforce absolute expiry: do not extend session life on page refresh
      const now = Math.floor(Date.now() / 1000);
      if (token.absoluteExpires && now > (token.absoluteExpires as number)) {
        return {}; // Clear token, invalidating the session
      }
      
      return token;
    },
    async session({ session, token }) {
      if (token && token.email) {
        session.user = {
          email: token.email as string,
          name: 'Admin',
          id: 'admin',
        } as any;
        // Match session expiry strictly to the absolute token expiry
        if (token.absoluteExpires) {
          session.expires = new Date((token.absoluteExpires as number) * 1000).toISOString() as any;
        }
      } else {
        // Invalidate session if token is cleared or expired
        session.user = { email: '', name: '', id: '' } as any;
      }
      return session;
    },
  },
  pages: {
    signIn: '/admin/login',
  },
  secret: process.env.AUTH_SECRET,
});
