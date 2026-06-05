"use client";

import {
  Play,
  Square,
  FileText,
  Brain,
  Upload,
  FileOutput,
  Webhook,
  GitBranch,
  Mail,
} from "lucide-react";

const nodes = [
  {
    type: "start",
    label: "Start",
    icon: Play,
  },
  {
    type: "formInput",
    label: "Form Input",
    icon: FileText,
  },
  {
    type: "aiPrompt",
    label: "AI Prompt",
    icon: Brain,
  },
  {
    type: "fileUpload",
    label: "File Upload",
    icon: Upload,
  },
  {
    type: "pdfGenerator",
    label: "PDF Generator",
    icon: FileOutput,
  },
  {
    type: "webhook",
    label: "Webhook",
    icon: Webhook,
  },
  {
    type: "condition",
    label: "Condition",
    icon: GitBranch,
  },
  {
    type: "email",
    label: "Email",
    icon: Mail,
  },
  {
    type: "end",
    label: "End",
    icon: Square,
  },
];

export default function NodePalette() {
  return (
    <div className="w-72 bg-white border-r p-4 overflow-y-auto">
      <h2 className="font-semibold text-lg mb-4">
        Workflow Nodes
      </h2>

      <div className="space-y-3">
        {nodes.map((node) => {
          const Icon = node.icon;

          return (
           <div
  key={node.type}
  draggable
  onDragStart={(event) => {
    event.dataTransfer.setData(
      "application/reactflow",
      node.type
    );

    event.dataTransfer.effectAllowed =
      "move";
  }}
  className="flex items-center gap-3 border rounded-lg p-3 cursor-move hover:bg-slate-50"
>
              <Icon size={18} />

              <span>
                {node.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}