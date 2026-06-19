"use client";

import { ReactNode } from "react";
import Header from "@/components/layout/Header";
import { useSidebar } from "@/context/SidebarContext";
import { usePathname } from "next/navigation";

export default function DashboardContent({ children }: { children: ReactNode }) {
  const { collapsed } = useSidebar();
  const pathname = usePathname();
  
  // Pages that need full width (no container constraints)
  const fullWidthPages = [
    '/dashboard/workflows/builder',
    '/dashboard/forms/builder',
    '/dashboard/prompts/builder',
  ];
  
  const isFullWidthPage = 
    pathname.includes('/workflows/builder') || 
    (pathname.includes('/dashboard/workflows/') && !pathname.endsWith('/workflows')) ||
    pathname.includes('/forms/builder') ||
    (pathname.includes('/dashboard/forms/') && !pathname.endsWith('/forms')) ||
    pathname.includes('/prompts/builder') ||
    (pathname.includes('/dashboard/prompts/') && !pathname.endsWith('/prompts'));

  return (
    <div className={`
      flex-1 
      min-w-0
      flex 
      flex-col 
      h-screen 
      overflow-hidden
      transition-all 
      duration-300
      md:ml-16
      lg:ml-20
      ${
        collapsed 
          ? "md:ml-16 lg:ml-20" 
          : "md:ml-56 lg:ml-64"
      }
    `}>
      <Header />
      <main className={`flex-1 ${
        isFullWidthPage 
          ? "bg-gray-50 flex flex-col overflow-hidden" 
          : "bg-gray-50 p-4 md:p-6 overflow-y-auto"
      }`}>
        {isFullWidthPage ? (
          children
        ) : (
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        )}
      </main>
    </div>
  );
}
