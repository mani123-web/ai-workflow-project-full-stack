import NextAuth, {
  DefaultSession,
} from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
         name?: string | null;
      email?: string | null;
      image?: string | null;
      provider?: string;
      role?: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
     provider?: string;
     role?: string;
  }
}