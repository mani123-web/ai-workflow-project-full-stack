import { Handle, Position } from "reactflow";

export default function MergePDFNode() {
  return (
    <div className="bg-green-100 border-2 border-green-500 rounded-xl px-4 py-3 min-w-45">
      <Handle type="target" position={Position.Left} />

      <p className="font-semibold">
        Merge PDF
      </p>

      <Handle type="source" position={Position.Right} />
    </div>
  );
}