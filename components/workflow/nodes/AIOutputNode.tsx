import { Handle, Position } from "reactflow";

export default function AIOutputNode() {
  return (
    <div className="bg-violet-100 border-2 border-violet-500 rounded-xl px-4 py-3 min-w-45">
      <Handle type="target" position={Position.Left} />

      <p className="font-semibold">
        AI Output
      </p>

      <Handle type="source" position={Position.Right} />
    </div>
  );
}