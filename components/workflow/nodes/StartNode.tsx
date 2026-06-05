import { Handle, Position } from "reactflow";

export default function StartNode() {
  return (
    <div className="bg-green-100 border-2 border-green-500 rounded-xl px-4 py-3 min-w-45">
      <p className="font-semibold">
        Start
      </p>

      <Handle
        type="source"
        position={Position.Right}
      />
    </div>
  );
}