"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "@/context/SidebarContext";

import {
  Menu,
  LayoutDashboard,
  Workflow,
  FileText,
  Bot,
  Activity,
  FolderOpen,
  GitBranch,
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
  //{
   // name: "Executions",
    //href: "/dashboard/executions",
    //icon: Activity,
  //},
  //{
  //  name: "Files",
   // href: "/dashboard/files",
   // icon: FolderOpen,
  //},
  {
  name: "Workflow Builder",
  href: "/dashboard/workflows/builder",
  icon: GitBranch,
},
  {
  name: "Form Builder",
  href: "/dashboard/forms/builder",
  icon: FileText,
}
];

export default function Sidebar() {
  const pathname = usePathname();
  const { collapsed, setCollapsed } = useSidebar();

  return (
    <aside
      className={`
        min-h-screen
        fixed
        left-0
        top-0
        bottom-0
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
          collapsed
            ? "w-16 md:w-20"
            : "w-56 md:w-64"
        }
      `}
    >
      {/* Header */}

      <div className="h-18 px-4 border-b border-slate-800 flex items-center justify-between">
        {!collapsed && (
          <div>
            <h2 className="text-white font-bold text-lg">
              AI Workflow
            </h2>

            <p className="text-xs text-slate-400">
              Automation Platform
            </p>
          </div>
        )}

        <button
          onClick={() =>
            setCollapsed(
              !collapsed
            )
          }
          className="text-slate-400 hover:text-white transition"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Menu */}

      <nav className="flex-1 p-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex
                items-center
                ${
                  collapsed
                    ? "justify-center"
                    : ""
                }
                gap-3
                px-4
                py-3
                rounded-xl
                mb-2
                transition-all
                duration-200
                ${
                  isActive
                    ? "bg-slate-800 text-white"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }
              `}
            >
              <Icon
                size={20}
                className="shrink-0"
              />

              {!collapsed && (
                <span className="font-medium">
                  {item.name}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}

      <div className="border-t border-slate-800 p-4">
        {!collapsed ? (
          <p className="text-xs text-slate-500">
            Version 1.0
          </p>
        ) : null}
      </div>
    </aside>
  );
}