import { Handle, Position } from "reactflow";

export default function FormInputNode() {
  return (
    <div className="bg-blue-100 border-2 border-blue-500 rounded-xl px-4 py-3 min-w-45">
      <Handle
        type="target"
        position={Position.Left}
      />

      <p className="font-semibold">
        Form Input
      </p>

      <Handle
        type="source"
        position={Position.Right}
      />
    </div>
  );
}