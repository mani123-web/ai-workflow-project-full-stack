import { Handle, Position } from "reactflow";

export default function ConditionNode() {
  return (
    <div className="bg-yellow-100 border-2 border-yellow-500 rounded-xl px-4 py-3 min-w-45">
      <Handle
        type="target"
        position={Position.Left}
      />

      <p className="font-semibold">
        Condition
      </p>

      <Handle
        type="source"
        position={Position.Right}
      />
    </div>
  );
}