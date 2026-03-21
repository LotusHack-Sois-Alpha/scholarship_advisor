import type { NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authConfig: NextAuthConfig = {
  pages: {
    signIn: "/auth/signin",
  },
  session: { strategy: "jwt" },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const role = auth?.user?.role;
      const path = nextUrl.pathname;
      
      const isAuthPath = path.startsWith("/auth");

      if (isLoggedIn) {
        if (role === "student") {
          if (!path.startsWith("/student")) {
            return Response.redirect(new URL("/student", nextUrl));
          }
        } else if (role === "institution") {
          if (!path.startsWith("/advisor")) {
            return Response.redirect(new URL("/advisor", nextUrl));
          }
        }
        return true;
      }

      if (!isAuthPath) {
        return false;
      }

      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.username = user.username;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string;
        session.user.username = token.username as string;
      }
      return session;
    }
  },
  providers: [
    CredentialsProvider({
      name: "Hunter Account",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "test_student" },
        password: { label: "Password", type: "password", placeholder: "test1234" }
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) return null;
        
        try {
          const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              username: credentials.username,
              password: credentials.password,
            })
          });

          if (!res.ok) return null;

          const user = await res.json();
          return {
            id: user.id,
            name: user.username,
            username: user.username,
            role: user.role
          };
        } catch (e) {
          console.error("Auth fetch failed:", e);
          return null;
        }
      }
    })
  ],
};
