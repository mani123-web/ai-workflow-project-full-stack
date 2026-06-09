"use client";
import {
  Play, Square, FileText, Brain, FileOutput, Webhook,
  GitBranch, Mail, Clock, List, CheckCircle, Cpu, Sparkles,
  FileBadge, Files, Cloud, Download, Trash2, Bell, Send, Upload,
  Search, ChevronUp,
} from "lucide-react";
import { useState } from "react";

const groups = [
  {
    label: "Operations",
    nodes: [
      { type: "start", label: "Start", icon: Play },
      { type: "end", label: "End", icon: Square },
      { type: "condition", label: "Condition", icon: GitBranch },
      { type: "delay", label: "Delay", icon: Clock },
    ],
  },
  {
    label: "Tools",
    nodes: [
      { type: "webhook", label: "Webhook", icon: Webhook },
      { type: "formSelector", label: "Form Selector", icon: List },
      { type: "formInput", label: "Form Input", icon: FileText },
      { type: "formValidation", label: "Form Validation", icon: CheckCircle },
      { type: "prompt", label: "AI Prompt", icon: Brain },
      { type: "aiModel", label: "AI Model", icon: Cpu },
      { type: "aiOutput", label: "AI Output", icon: Sparkles },
    ],
  },
  {
    label: "Data",
    nodes: [
      { type: "fileUpload", label: "File Upload", icon: Upload },
      { type: "generatePDF", label: "Generate PDF", icon: FileOutput },
      { type: "generateDOCX", label: "Generate DOCX", icon: FileBadge },
      { type: "mergePDF", label: "Merge PDF", icon: Files },
      { type: "cloudinaryStorage", label: "Cloudinary Storage", icon: Cloud },
      { type: "downloadFile", label: "Download File", icon: Download },
      { type: "deleteFile", label: "Delete File", icon: Trash2 },
    ],
  },
  {
    label: "Delivery",
    nodes: [
      { type: "email", label: "Email", icon: Mail },
      { type: "notification", label: "Notification", icon: Bell },
      { type: "webhookAction", label: "Webhook Action", icon: Send },
    ],
  },
];

export default function NodePalette() {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(
    Object.fromEntries(groups.map((g) => [g.label, true]))
  );
  const [search, setSearch] = useState("");

  const toggle = (label: string) =>
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));

  const filtered = search.trim().toLowerCase();

  return (
    <div className="w-40 h-full bg-white border-r border-gray-200 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
        <span className="text-sm font-semibold text-gray-800">Palette</span>
        <div className="flex items-center gap-2 text-gray-400">
          <Search size={14} className="cursor-pointer hover:text-gray-600" />
          <ChevronUp size={14} className="cursor-pointer hover:text-gray-600" />
        </div>
      </div>

      {/* Search (optional expand) */}
      {search !== undefined && (
        <div className="px-3 py-2 border-b border-gray-100">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search nodes..."
            className="w-full text-xs px-2 py-1.5 rounded-md border border-gray-200 bg-gray-50 outline-none focus:border-gray-400 placeholder-gray-400"
          />
        </div>
      )}

      {/* Groups */}
      <div className="flex-1 overflow-y-auto py-2">
        {groups.map((group) => {
          const visibleNodes = filtered
            ? group.nodes.filter((n) =>
                n.label.toLowerCase().includes(filtered)
              )
            : group.nodes;

          if (filtered && visibleNodes.length === 0) return null;

          return (
            <div key={group.label} className="mb-1">
              {/* Group Header */}
              <button
                onClick={() => toggle(group.label)}
                className="w-full flex items-center justify-between px-4 py-1.5 hover:bg-gray-50"
              >
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  {group.label}
                </span>
                <ChevronUp
                  size={13}
                  className={`text-gray-400 transition-transform duration-200 ${
                    openGroups[group.label] ? "" : "rotate-180"
                  }`}
                />
              </button>

              {/* Nodes */}
              {(openGroups[group.label] || !!filtered) && (
                <div className="px-3 pb-1 space-y-0.5">
                  {visibleNodes.map((node) => {
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.type}
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData(
                            "application/reactflow",
                            node.type
                          );
                          e.dataTransfer.effectAllowed = "move";
                        }}
                        className="flex items-center gap-2.5 px-2 py-2 rounded-md cursor-move hover:bg-gray-100 group"
                      >
                        <div className="w-6 h-6 rounded-md bg-gray-100 group-hover:bg-white flex items-center justify-center flex-shrink-0 border border-gray-200">
                          <Icon size={13} className="text-gray-600" />
                        </div>
                        <span className="text-xs text-gray-700 font-medium">
                          {node.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}