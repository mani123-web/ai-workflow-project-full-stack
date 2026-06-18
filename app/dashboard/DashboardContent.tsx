"use client";

import { ReactNode } from "react";
import Header from "@/components/layout/Header";
import { useSidebar } from "@/context/SidebarContext";

export default function DashboardContent({ children }: { children: ReactNode }) {
  const { collapsed } = useSidebar();

  return (
    <div className={`flex-1 flex flex-col h-screen transition-all duration-300 ${collapsed ? "ml-16 md:ml-20" : "ml-56 md:ml-64"}`}>
      <Header />
      <main className="flex-1 overflow-auto bg-gray-50">{children}</main>
    </div>
  );
}
