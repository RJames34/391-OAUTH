import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],
});

// import NextAuth from "next-auth"
// import GitHub from "next-auth/providers/github"
 
// export const { handlers, auth } = NextAuth({
//   providers: [GitHub],
// })