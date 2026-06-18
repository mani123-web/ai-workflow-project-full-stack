import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import bcrypt from "bcryptjs";

import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { getUserRole } from "@/lib/admin";

export const authOptions: AuthOptions = {
  session: {
    strategy: "jwt",
  },

  providers: [
    CredentialsProvider({
      name: "credentials",

      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        await connectDB();

        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = await User.findOne({
          email: credentials.email,
        });

        if (!user || !user.password) {
          return null;
        }

        const isMatch = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isMatch) {
          return null;
        }

        return {
          id: String(user._id),
          name: user.name,
          email: user.email,
          image: user.image || "",
          role: user.role,
        };
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    GitHubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      await connectDB();

      if (
        account?.provider === "google" ||
        account?.provider === "github"
      ) {
        if (!user.email) {
          return false;
        }

        const existingUser = await User.findOne({
          email: user.email,
        });

        if (!existingUser) {
          await User.create({
            name: user.name || "Unknown User",
            email: user.email,
            image: user.image || "",
            provider: account.provider as "google" | "github",
            emailVerified: true,
            role: getUserRole(user.email!),
          });
        } else {
          await User.updateOne(
            { email: user.email },
            {
              name: user.name,
              image: user.image || existingUser.image,
              provider: account.provider,
              role: getUserRole(user.email!),
            }
          );
        }
      }

      return true;
    },

    async jwt({ token, user, account, trigger, session }) {
      if (user) {
        token.id = String(user.id);
        token.name = user.name;
        token.email = user.email;
        token.picture = user.image;
        token.provider = account?.provider;
        
        // Get role from database using email instead of id
        try {
          await connectDB();
          const dbUser = await User.findOne({ email: user.email });
          token.role = dbUser?.role || 'user';
        } catch (error) {
          console.error('Error fetching user role:', error);
          token.role = 'user';
        }
      }
      if (trigger === "update" && session) {
        if (session.name) token.name = session.name;
        if (session.image) token.picture = session.image;
      }

      return token;
    },

    async session({ session, token }) {
        if (session.user) {
    session.user.id = token.id as string;
    session.user.name = token.name as string;
    session.user.email = token.email as string;
    session.user.image = token.picture as string;
       session.user.provider = token.provider as any;
       session.user.role = token.role as string;
  }
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
};