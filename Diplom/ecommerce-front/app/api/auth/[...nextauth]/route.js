import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { mongooseConnect } from "../../../../lib/mongoose";
import { User } from "../../../../models/User";

export const authOptions = {
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  secret: process.env.NEXTAUTH_SECRET,
  cookies: {
    sessionToken: {
      name: `frontend-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    },
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === 'google' && user?.email) {
        try {
          await mongooseConnect();
          
          let dbUser = await User.findOne({ email: user.email });
          
          if (!dbUser) {
            dbUser = await User.create({
              email: user.email,
              password: '',
              name: user.name || '',
              username: user.name || user.email.split('@')[0],
              emailVerified: true,
              image: user.image || '',
            });
            console.log('✅ User created via Google OAuth:', user.email);
          } else {
            if (!dbUser.emailVerified) {
              dbUser.emailVerified = true;
            }
            if (user.name && !dbUser.name) {
              dbUser.name = user.name;
            }
            if (user.image && !dbUser.image) {
              dbUser.image = user.image;
            }
            await dbUser.save();
            console.log('✅ User updated via Google OAuth:', user.email);
          }
          
          return true;
        } catch (error) {
          console.error('❌ Error in signIn callback:', error);
          return true;
        }
      }
      return true;
    },
    async jwt({ token, user, account, profile }) {
      if (user && account?.provider === 'google') {
        try {
          await mongooseConnect();
          const dbUser = await User.findOne({ email: user.email }).select('-password');
          if (dbUser) {
            token.id = dbUser._id.toString();
            token.email = dbUser.email;
            token.emailVerified = dbUser.emailVerified;
            token.name = dbUser.name || user.name;
            token.image = dbUser.image || user.image;
          } else {
            token.id = user.id;
            token.email = user.email;
            token.emailVerified = user.emailVerified || true;
            token.name = user.name;
            token.image = user.image;
          }
        } catch (error) {
          console.error('Error in jwt callback:', error);
          token.id = user.id;
          token.email = user.email;
          token.emailVerified = true;
          token.name = user.name;
          token.image = user.image;
        }
      }
      
      if (token.email && !user) {
        try {
          await mongooseConnect();
          const dbUser = await User.findOne({ email: token.email }).select('-password');
          if (dbUser) {
            token.id = dbUser._id.toString();
            token.emailVerified = dbUser.emailVerified;
            token.name = dbUser.name || token.name;
            token.image = dbUser.image || token.image;
          }
        } catch (error) {
          console.error('Error updating JWT token:', error);
        }
      }
      
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.emailVerified = token.emailVerified;
        session.user.name = token.name || session.user.name;
        session.user.image = token.image || session.user.image;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      const frontendUrl = process.env.NEXT_PUBLIC_APP_URL || baseUrl;
      if (url.includes('callback') || url === frontendUrl || url === baseUrl) {
        return frontendUrl;
      }
      if (url.startsWith(frontendUrl)) return url;
      return frontendUrl;
    },
  },
  pages: {
    signIn: '/login',
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };

