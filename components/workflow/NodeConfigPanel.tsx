"use client";

import { Node } from "reactflow";

interface Props {
  selectedNode: Node | null;
  updateNodeData: (
    nodeId: string,
    key: string,
    value: string
  ) => void;
}

export default function NodeConfigPanel({
  selectedNode,
  updateNodeData,
}: Props) {
  if (!selectedNode) {
    return (
      <div className="w-80 border-l bg-white p-4">
        Select a node
      </div>
    );
  }

  const type = selectedNode.type;

  return (
    <div className="w-80 border-l bg-sky-50 p-4">
      <h2 className="font-semibold text-lg mb-4">
        Node Configuration
      </h2>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium">
            Node Type
          </label>
          <input
            value={selectedNode.type}
            disabled
            className="w-full border rounded-lg p-2 mt-1 bg-slate-100"
          />
        </div>

        <div>
          <label className="text-sm font-medium">
            Node ID
          </label>
          <input
            value={selectedNode.id}
            disabled
            className="w-full border rounded-lg p-2 mt-1 bg-slate-100"
          />
        </div>

        {/* ✅ Prompt Node */}
        {type === "prompt" && (
          <div>
            <label className="text-sm font-medium">Prompt</label>
            <textarea
              value={selectedNode.data?.prompt || ""}
              onChange={(e) =>
                updateNodeData(selectedNode.id, "prompt", e.target.value)
              }
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
        )}

        {/* ✅ Email Node */}
        {type === "email" && (
          <div>
            <label className="text-sm font-medium">Recipient</label>
            <input
              value={selectedNode.data?.recipient || ""}
              onChange={(e) =>
                updateNodeData(selectedNode.id, "recipient", e.target.value)
              }
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
        )}

        {/* ✅ Generate PDF Node */}
        {type === "generatePDF" && (
          <div>
            <label className="text-sm font-medium">Template Name</label>
            <input
              value={selectedNode.data?.template || ""}
              onChange={(e) =>
                updateNodeData(selectedNode.id, "template", e.target.value)
              }
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
        )}

        {/* ✅ Cloudinary Storage Node */}
        {type === "cloudinaryStorage" && (
          <div>
            <label className="text-sm font-medium">Folder</label>
            <input
              value={selectedNode.data?.folder || ""}
              onChange={(e) =>
                updateNodeData(selectedNode.id, "folder", e.target.value)
              }
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
        )}
      </div>
    </div>
  );
}