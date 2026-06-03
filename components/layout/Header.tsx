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
   <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-6 flex items-center justify-between gap-4 sticky top-0 z-10">
  <div className="flex-1 min-w-0">
    <h3 className="font-bold text-lg md:text-xl truncate">
      AI Workflow Platform
    </h3>
  </div>

  <div className="shrink-0">
    <UserProfile />
  </div>
</header>
  );
}