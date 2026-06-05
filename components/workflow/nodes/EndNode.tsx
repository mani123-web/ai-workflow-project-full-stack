import { Handle, Position } from "reactflow";

export default function EndNode() {
  return (
    <div className="bg-red-100 border-2 border-red-500 rounded-xl px-4 py-3 min-w-45">
      <Handle
        type="target"
        position={Position.Left}
      />

      <p className="font-semibold">
        End
      </p>
    </div>
  );
}