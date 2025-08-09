import type { NextAuthOptions } from "next-auth";
// import GitHubProvider from "next-auth/providers/github";
// import { GithubProfile } from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { GoogleProfile } from "next-auth/providers/google";
import { MongoDBAdapter } from "@next-auth/mongodb-adapter";
import client from "@/app/lib/client";

const adapterInstance = MongoDBAdapter(client);

export const options: NextAuthOptions = {
  providers: [
    // GitHubProvider({
    //   clientId: process.env.GITHUB_ID as string,
    //   clientSecret: process.env.GITHUB_SECERT as string,

    //   profile(profile: GithubProfile) {
    //     const userRole = "GitHub User";

    //     return {
    //       id: profile.id.toString(),
    //       name: profile.name ?? profile.login,
    //       email: profile.email,
    //       image: profile.avatar_url,
    //       role: userRole,
    //     };
    //   },
    // }),

    GoogleProvider({
      clientId: process.env.GOOGLE_ID as string,
      clientSecret: process.env.GOOGLE_SECRET as string,

      profile(profile: GoogleProfile) {
        const userRole = "Google User";

        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          role: userRole,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role;
      }
      return session;
    },
  },

  adapter: adapterInstance,
  session: {
    strategy: "jwt",
  },
};
