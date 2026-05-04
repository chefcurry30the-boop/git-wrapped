import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

interface GitHubProfile {
  login: string;
  id: number;
  avatar_url: string;
  name?: string;
  email?: string;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
      checks: ["state"],
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account) {
        token.accessToken = account.access_token;
      }
      if (profile) {
        token.login = (profile as unknown as GitHubProfile).login;
      }
      return token;
    },
    async session({ session, token }) {
      if (token?.accessToken) {
        session.accessToken = token.accessToken as string;
      }
      if (token?.login) {
        session.user.login = token.login as string;
      }
      return session;
    },
  },
});
