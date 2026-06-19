"use client";

import { ChevronDown, Menu } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import UserProfile from "../auth/UserProfile";
import { useSidebar } from "@/context/SidebarContext";

export default function Header() {
  const { data: session } = useSession();
  const router = useRouter();
  const { setMobileOpen } = useSidebar();

  const [open, setOpen] = useState(false);

 return (
   <header className="h-14 md:h-16 bg-white border-b border-slate-200 px-3 md:px-6 flex items-center justify-between gap-2 md:gap-4 sticky top-0 z-10">
  {/* Mobile menu button */}
  <button
    onClick={() => setMobileOpen(true)}
    className="p-2 -ml-2 text-gray-600 hover:text-gray-900 md:hidden"
  >
    <Menu size={20} />
  </button>

  <div className="flex-1 min-w-0">
    <h3 className="font-bold text-base md:text-lg lg:text-xl truncate">
      AI Workflow Platform
    </h3>
  </div>

  <div className="shrink-0">
    <UserProfile />
  </div>
</header>
  );
}