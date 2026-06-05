import { Handle, Position } from "reactflow";

export default function FileUploadNode() {
  return (
    <div className="bg-cyan-100 border-2 border-cyan-500 rounded-xl px-4 py-3 min-w-45">
      <Handle
        type="target"
        position={Position.Left}
      />

      <p className="font-semibold">
        File Upload
      </p>

      <Handle
        type="source"
        position={Position.Right}
      />
    </div>
  );
}