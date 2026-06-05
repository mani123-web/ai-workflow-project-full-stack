import { Handle, Position } from "reactflow";

export default function DownloadFileNode() {
  return (
    <div className="bg-orange-100 border-2 border-orange-500 rounded-xl px-4 py-3 min-w-45">
      <Handle type="target" position={Position.Left} />

      <p className="font-semibold">
        Download File
      </p>

      <Handle type="source" position={Position.Right} />
    </div>
  );
}