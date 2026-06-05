import { Handle, Position } from "reactflow";

export default function EmailNode() {
  return (
    <div className="bg-indigo-100 border-2 border-indigo-500 rounded-xl px-4 py-3 min-w-45">
      <Handle
        type="target"
        position={Position.Left}
      />

      <p className="font-semibold">
        Email
      </p>

      <Handle
        type="source"
        position={Position.Right}
      />
    </div>
  );
}