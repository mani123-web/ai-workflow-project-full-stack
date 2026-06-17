"use client";

import { ReactNode } from "react";
import Header from "@/components/layout/Header";
import { useSidebar } from "@/context/SidebarContext";

export default function DashboardContent({ children }: { children: ReactNode }) {
  const { collapsed } = useSidebar();

  return (
    <div className={`flex-1 flex flex-col transition-all duration-300 ${collapsed ? "ml-20" : "ml-64"}`}>
      <Header />
      <main>{children}</main>
    </div>
  );
}
