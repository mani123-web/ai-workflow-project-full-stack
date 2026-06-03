"use client";

import { ChevronDown } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import UserProfile from "../auth/UserProfile";

export default function Header() {
  const { data: session } = useSession();
  const router = useRouter();

  const [open, setOpen] = useState(false);

  return (
    <header className=" bg-white border-slate-200 border-2 px-5 py-3 h-18 flex items-center justify-between sticky top-0 z-10 ">
      <div>
        <h3 className="font-bold text-xl">
          AI Workflow Platform
        </h3>
      </div>

      <UserProfile />
    </header>
  );
}