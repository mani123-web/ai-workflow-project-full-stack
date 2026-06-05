import { Handle, Position } from "reactflow";

export default function WebhookNode() {
  return (
    <div className="bg-pink-100 border-2 border-pink-500 rounded-xl px-4 py-3 min-w-45">
      <Handle
        type="target"
        position={Position.Left}
      />

      <p className="font-semibold">
        Webhook
      </p>

      <Handle
        type="source"
        position={Position.Right}
      />
    </div>
  );
}