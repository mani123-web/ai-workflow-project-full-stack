import { Handle, Position } from "reactflow";

export default function DelayNode() {
  return (
    <div className="bg-slate-100 border-2 border-slate-500 rounded-xl px-4 py-3 min-w-45">
      <Handle
        type="target"
        position={Position.Left}
      />

      <p className="font-semibold">
        Delay
      </p>

      <Handle
        type="source"
        position={Position.Right}
      />
    </div>
  );
}