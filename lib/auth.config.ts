import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  providers: [], // Empty array for middleware compatibility
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.includes("/chat");
      const isOnLogin = nextUrl.pathname.includes("/login");
      
      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Redirect to login
      } else if (isOnLogin) {
        if (isLoggedIn) {
          return Response.redirect(new URL("/chat", nextUrl));
        }
        return true;
      }
      return true;
    },
  },
} satisfies NextAuthConfig;
