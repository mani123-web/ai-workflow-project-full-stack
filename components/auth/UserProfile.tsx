"use client";

import { ChevronDown } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UserProfile() {
  const { data: session } = useSession();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const isCredentialsUser = session?.user?.provider === "credentials";
  return (
    <div className="flex items-center gap-5">
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2"
        >
          <img
            src={
              session?.user?.image ||
              `https://ui-avatars.com/api/?name=${session?.user?.name}`
            }
            alt="profile"
            className="w-10 h-10 rounded-full border"
          />

          <ChevronDown size={18} />
        </button>

        {open && (
          <div className="absolute right-0 top-12 w-72 bg-white border rounded-xl shadow-lg">
            <div className="p-4 border-b">
              <p className="font-semibold">{session?.user?.name}</p>

              <p className="text-sm text-gray-500">{session?.user?.email}</p>
            </div>

            {isCredentialsUser && (
              <button
                className="w-full text-left px-4 py-3 hover:bg-gray-100"
                onClick={() => router.push("/dashboard/settings")}
              >
                Update Profile
              </button>
            )}

            <button
              onClick={() =>
                signOut({
                  callbackUrl: "/login",
                })
              }
              className="w-full text-left px-4 py-3 text-red-500 hover:bg-gray-100 rounded-xl"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
