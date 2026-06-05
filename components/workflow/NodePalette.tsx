"use client";

import {
  Play,
  Square,
  GitBranch,
  Clock3,
  Webhook,

  ListChecks,
  FileText,
  ShieldCheck,

  Brain,
  Cpu,
  Sparkles,

  FileOutput,
  FilePlus2,
  Files,

  Cloud,
  Download,
  Trash2,

  Mail,
  Bell,
  Send,
   Upload,
} from "lucide-react";

const nodes = [
  // Core
  {
    type: "start",
    label: "Start",
    icon: Play,
  },
  {
    type: "end",
    label: "End",
    icon: Square,
  },
  {
    type: "condition",
    label: "Condition",
    icon: GitBranch,
  },
  {
    type: "delay",
    label: "Delay",
    icon: Clock3,
  },
  {
    type: "webhook",
    label: "Webhook",
    icon: Webhook,
  },

  // Form
  {
    type: "formSelector",
    label: "Form Selector",
    icon: ListChecks,
  },
  {
    type: "formInput",
    label: "Form Input",
    icon: FileText,
  },
  {
    type: "formValidation",
    label: "Form Validation",
    icon: ShieldCheck,
  },

  // AI
  {
    type: "prompt",
    label: "Prompt",
    icon: Brain,
  },
  {
    type: "aiModel",
    label: "AI Model",
    icon: Cpu,
  },
  {
    type: "aiOutput",
    label: "AI Output",
    icon: Sparkles,
  },

  // Documents
  {
    type: "generatePDF",
    label: "Generate PDF",
    icon: FileOutput,
  },
  {
    type: "generateDOCX",
    label: "Generate DOCX",
    icon: FilePlus2,
  },
  {
    type: "mergePDF",
    label: "Merge PDF",
    icon: Files,
  },

  // Storage (Firebase → Cloudinary)
  {
    type: "cloudinaryStorage",
    label: "Cloudinary Storage",
    icon: Cloud,
  },
  {
    type: "downloadFile",
    label: "Download File",
    icon: Download,
  },
  {
    type: "deleteFile",
    label: "Delete File",
    icon: Trash2,
  },

  // Communication
  {
    type: "email",
    label: "Email",
    icon: Mail,
  },
  {
    type: "notification",
    label: "Notification",
    icon: Bell,
  },
  {
    type: "webhookAction",
    label: "Webhook Action",
    icon: Send,
  },
  {
  type: "fileUpload",
  label: "File Upload",
  icon: Upload,
},
];

export default function NodePalette() {
  return (
    <div className="w-72 bg-sky-50 border-r p-4 overflow-y-auto">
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