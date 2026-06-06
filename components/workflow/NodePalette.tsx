"use client";
import {
  Play,
  Square,
  FileText,
  Brain,
  FileOutput,
  Webhook,
  GitBranch,
  Mail,
  Clock,
  List,
  CheckCircle,
  Cpu,
  Sparkles,
  FileBadge,
  Files,
  Cloud,
  Download,
  Trash2,
  Bell,
  Send,
  Upload,
} from "lucide-react";

const nodes = [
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
    icon: Clock,
  },

  {
    type: "webhook",
    label: "Webhook",
    icon: Webhook,
  },

  {
    type: "formSelector",
    label: "Form Selector",
    icon: List,
  },

  {
    type: "formInput",
    label: "Form Input",
    icon: FileText,
  },

  {
    type: "formValidation",
    label: "Form Validation",
    icon: CheckCircle,
  },

  {
    type: "prompt",
    label: "AI Prompt",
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
  {
    type: "fileUpload",
    label: "File Upload",
    icon: Upload,
  },

  {
    type: "generatePDF",
    label: "Generate PDF",
    icon: FileOutput,
  },

  {
    type: "generateDOCX",
    label: "Generate DOCX",
    icon: FileBadge,
  },

  {
    type: "mergePDF",
    label: "Merge PDF",
    icon: Files,
  },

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
];
export default function NodePalette() {
  return (
    <div className="w-45 h-full bg-sky-50 border-r p-4 overflow-y-auto">
      <h2 className="font-semibold text-lg mb-4">Workflow Nodes</h2>

      <div className="space-y-3">
        {nodes.map((node) => {
          const Icon = node.icon;

          return (
            <div
              key={node.type}
              draggable
              onDragStart={(event) => {
                event.dataTransfer.setData("application/reactflow", node.type);

                event.dataTransfer.effectAllowed = "move";
              }}
              className="flex items-center gap-3 border rounded-lg p-3 cursor-move hover:bg-slate-50"
            >
              <Icon size={18} />

              <span>{node.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
