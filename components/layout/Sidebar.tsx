"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "@/context/SidebarContext";
import { useEffect } from "react";

import {
  Menu,
  LayoutDashboard,
  Workflow,
  FileText,
  Bot,
  X,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Workflows",
    href: "/dashboard/workflows",
    icon: Workflow,
  },
  {
    name: "Forms",
    href: "/dashboard/forms",
    icon: FileText,
  },
  {
    name: "Prompts",
    href: "/dashboard/prompts",
    icon: Bot,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar();

  // Close mobile sidebar when clicking outside
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setMobileOpen]);

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={`
          h-screen
          fixed
          left-0
          top-0
          bg-slate-950
          border-r
          border-slate-800
          transition-all
          duration-300
          flex
          flex-col
          overflow-y-auto
          z-40
          ${
            // Mobile: show/hide based on mobileOpen
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }
          md:translate-x-0
          ${
            // Desktop: collapsed/expanded width
            collapsed
              ? "w-64 md:w-16 lg:w-20"
              : "w-64 md:w-56 lg:w-64"
          }
        `}
      >
        {/* Header */}
        <div className="h-16 px-3 md:px-4 border-b border-slate-800 flex items-center justify-between">
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <h2 className="text-white font-bold text-base md:text-lg truncate">
                AI Workflow
              </h2>
              <p className="text-xs text-slate-400 truncate">
                Automation Platform
              </p>
            </div>
          )}

          <div className="flex items-center gap-2">
            {/* Mobile close button */}
            <button
              onClick={() => setMobileOpen(false)}
              className="text-slate-400 hover:text-white transition md:hidden"
            >
              <X size={20} />
            </button>
            
            {/* Desktop collapse toggle */}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="text-slate-400 hover:text-white transition hidden md:block"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-2 md:p-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`
                  flex
                  items-center
                  gap-3
                  px-3
                  py-2.5
                  md:py-3
                  rounded-lg
                  md:rounded-xl
                  mb-1
                  md:mb-2
                  transition-all
                  duration-200
                  text-sm
                  md:text-base
                  ${
                    collapsed && !mobileOpen
                      ? "md:justify-center"
                      : ""
                  }
                  ${
                    isActive
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:bg-slate-900 hover:text-white"
                  }
                `}
              >
                <Icon
                  size={18}
                  className="shrink-0 md:w-5 md:h-5"
                />

                {(!collapsed || mobileOpen) && (
                  <span className="font-medium truncate">
                    {item.name}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-800 p-3 md:p-4">
          {(!collapsed || mobileOpen) && (
            <p className="text-xs text-slate-500 truncate">
              Version 1.0
            </p>
          )}
        </div>
      </aside>
    </>
  );
}