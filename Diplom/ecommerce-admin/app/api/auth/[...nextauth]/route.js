import NextAuth, { getServerSession } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { MongoDBAdapter } from "@auth/mongodb-adapter"
import clientPromise from "@/lib/mongodb"

const adminEmails = ["elis.yolcuev@mail.ru"]

export const authOptions = {
  adapter: MongoDBAdapter(clientPromise),
  secret: process.env.NEXTAUTH_SECRET,
  cookies: {
    sessionToken: {
      name: `admin-auth.session-token`,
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
    async signIn({ user }) {
      if (user?.email && adminEmails.includes(user.email)) {
        return true
      }
      return false
    },
    async session({ session }) {
      if (session?.user?.email && adminEmails.includes(session.user.email)) {
        return {
          ...session,
          isAdmin: true,
        }
      }
      return session
    },
    async redirect({ url, baseUrl }) {
      const adminUrl = process.env.NEXTAUTH_URL || baseUrl;
      if (url.startsWith(adminUrl)) return url;
      return adminUrl;
    },
  },
  pages: {
    signIn: "/",
    error: "/",
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }

export async function isAdminRequest() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email || !adminEmails.includes(session.user.email)) {
    throw new Error("not an admin")
  }
}
