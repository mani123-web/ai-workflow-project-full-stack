"use client";

import { Node } from "reactflow";

interface Props {
  selectedNode: Node | null;
  updateNodeData: (nodeId: string, key: string, value: string) => void;
}

export default function NodeConfigPanel({ selectedNode, updateNodeData }: Props) {
  if (!selectedNode) return null;

  const type = selectedNode.type;

  const inputClass =
    "w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-sm bg-white focus:outline-none focus:border-gray-400 placeholder-gray-400";
  const disabledClass =
    "w-full border border-gray-100 rounded-lg px-3 py-2 mt-1 text-sm bg-gray-50 text-gray-500 cursor-not-allowed";
  const labelClass = "text-xs font-medium text-gray-500 uppercase tracking-wide";

  return (
    <div className="h-full w-full overflow-y-auto bg-white border-l border-gray-200">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200">
        <h2 className="text-sm font-semibold text-gray-800">Configuration</h2>
      </div>

      <div className="px-4 py-4 m-3 space-y-4">
        {/* Type */}
        <div className="bg-gray-50 rounded-lg px-3 py-2.5 border border-gray-100">
          <p className={labelClass}>Type</p>
          <p className="text-sm font-medium text-gray-800 mt-0.5 capitalize">{selectedNode.type}</p>
        </div>

        {/* Node ID */}
        <div className="bg-gray-50 rounded-lg px-3 py-2.5 border border-gray-100">
          <p className={labelClass}>Node ID</p>
          <p className="text-xs text-gray-500 mt-0.5 font-mono truncate">{selectedNode.id}</p>
        </div>

        <div className="border-t border-gray-100 pt-3">
          <p className={`${labelClass} mb-3`}>Properties</p>

          <div className="space-y-3">

            {type === "prompt" && (
              <div>
                <label className={labelClass}>Prompt</label>
                <textarea
                  value={selectedNode.data?.prompt || ""}
                  onChange={(e) => updateNodeData(selectedNode.id, "prompt", e.target.value)}
                  rows={4}
                  className={`${inputClass} resize-none`}
                  placeholder="Enter prompt..."
                />
              </div>
            )}

            {type === "email" && (
              <div>
                <label className={labelClass}>Recipient</label>
                <input value={selectedNode.data?.recipient || ""} onChange={(e) => updateNodeData(selectedNode.id, "recipient", e.target.value)} className={inputClass} placeholder="email@example.com" />
              </div>
            )}

            {type === "generatePDF" && (
              <div>
                <label className={labelClass}>Template Name</label>
                <input value={selectedNode.data?.template || ""} onChange={(e) => updateNodeData(selectedNode.id, "template", e.target.value)} className={inputClass} placeholder="Template name" />
              </div>
            )}

            {type === "cloudinaryStorage" && (
              <div>
                <label className={labelClass}>Folder</label>
                <input value={selectedNode.data?.folder || ""} onChange={(e) => updateNodeData(selectedNode.id, "folder", e.target.value)} className={inputClass} placeholder="Folder path" />
              </div>
            )}

            {type === "delay" && (
              <div>
                <label className={labelClass}>Delay (seconds)</label>
                <input type="number" value={selectedNode.data?.delaySeconds || ""} onChange={(e) => updateNodeData(selectedNode.id, "delaySeconds", e.target.value)} className={inputClass} placeholder="e.g. 30" />
              </div>
            )}

            {type === "formSelector" && (
              <div>
                <label className={labelClass}>Form ID</label>
                <input value={selectedNode.data?.formId || ""} onChange={(e) => updateNodeData(selectedNode.id, "formId", e.target.value)} className={inputClass} placeholder="Form ID" />
              </div>
            )}

            {type === "formValidation" && (
              <div>
                <label className={labelClass}>Validation Rule</label>
                <input value={selectedNode.data?.validationRule || ""} onChange={(e) => updateNodeData(selectedNode.id, "validationRule", e.target.value)} className={inputClass} placeholder="Validation rule" />
              </div>
            )}

            {type === "aiModel" && (
              <div>
                <label className={labelClass}>Model</label>
                <input value={selectedNode.data?.model || ""} onChange={(e) => updateNodeData(selectedNode.id, "model", e.target.value)} className={inputClass} placeholder="e.g. Gemini 2.5 Flash" />
              </div>
            )}

            {type === "aiOutput" && (
              <div>
                <label className={labelClass}>Output Variable</label>
                <input value={selectedNode.data?.outputVariable || ""} onChange={(e) => updateNodeData(selectedNode.id, "outputVariable", e.target.value)} className={inputClass} placeholder="Output variable name" />
              </div>
            )}

            {type === "generateDOCX" && (
              <div>
                <label className={labelClass}>Template Name</label>
                <input value={selectedNode.data?.template || ""} onChange={(e) => updateNodeData(selectedNode.id, "template", e.target.value)} className={inputClass} placeholder="Template name" />
              </div>
            )}

            {type === "mergePDF" && (
              <div>
                <label className={labelClass}>Merge Strategy</label>
                <input value={selectedNode.data?.mergeStrategy || ""} onChange={(e) => updateNodeData(selectedNode.id, "mergeStrategy", e.target.value)} className={inputClass} placeholder="Merge strategy" />
              </div>
            )}

            {type === "downloadFile" && (
              <div>
                <label className={labelClass}>File Source</label>
                <input value={selectedNode.data?.fileSource || ""} onChange={(e) => updateNodeData(selectedNode.id, "fileSource", e.target.value)} className={inputClass} placeholder="File source URL" />
              </div>
            )}

            {type === "deleteFile" && (
              <div>
                <label className={labelClass}>File ID</label>
                <input value={selectedNode.data?.fileId || ""} onChange={(e) => updateNodeData(selectedNode.id, "fileId", e.target.value)} className={inputClass} placeholder="File ID" />
              </div>
            )}

            {type === "fileUpload" && (
              <div>
                <label className={labelClass}>Allowed File Type</label>
                <input value={selectedNode.data?.allowedType || ""} onChange={(e) => updateNodeData(selectedNode.id, "allowedType", e.target.value)} className={inputClass} placeholder="e.g. .pdf, .docx" />
              </div>
            )}

            {type === "notification" && (
              <div>
                <label className={labelClass}>Message</label>
                <textarea value={selectedNode.data?.message || ""} onChange={(e) => updateNodeData(selectedNode.id, "message", e.target.value)} rows={3} className={`${inputClass} resize-none`} placeholder="Notification message" />
              </div>
            )}

            {type === "webhookAction" && (
              <div>
                <label className={labelClass}>Webhook URL</label>
                <input value={selectedNode.data?.url || ""} onChange={(e) => updateNodeData(selectedNode.id, "url", e.target.value)} className={inputClass} placeholder="https://..." />
              </div>
            )}

            {type === "start" && (
              <div>
                <label className={labelClass}>Workflow Type</label>
                <input value={selectedNode.data?.workflowType || ""} onChange={(e) => updateNodeData(selectedNode.id, "workflowType", e.target.value)} className={inputClass} placeholder="e.g. automated" />
              </div>
            )}

            {type === "end" && (
              <div>
                <label className={labelClass}>Success Message</label>
                <input value={selectedNode.data?.successMessage || ""} onChange={(e) => updateNodeData(selectedNode.id, "successMessage", e.target.value)} className={inputClass} placeholder="Workflow completed!" />
              </div>
            )}

            {type === "condition" && (
              <div>
                <label className={labelClass}>Condition Expression</label>
                <input value={selectedNode.data?.condition || ""} onChange={(e) => updateNodeData(selectedNode.id, "condition", e.target.value)} className={inputClass} placeholder="e.g. score > 50" />
              </div>
            )}

            {type === "webhook" && (
              <div>
                <label className={labelClass}>Webhook URL</label>
                <input value={selectedNode.data?.url || ""} onChange={(e) => updateNodeData(selectedNode.id, "url", e.target.value)} className={inputClass} placeholder="https://..." />
              </div>
            )}

            {type === "formInput" && (
              <div>
                <label className={labelClass}>Field Name</label>
                <input value={selectedNode.data?.fieldName || ""} onChange={(e) => updateNodeData(selectedNode.id, "fieldName", e.target.value)} className={inputClass} placeholder="Field name" />
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}