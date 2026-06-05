"use client";

import { Node } from "reactflow";

interface Props {
  selectedNode: Node | null;
}

export default function NodeConfigPanel({
  selectedNode,
}: Props) {
  if (!selectedNode) {
    return (
      <div className="w-80 border-l p-4">
        <p className="text-slate-500">
          Select a node
        </p>
      </div>
    );
  }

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
      </div>
    </div>
  );
}