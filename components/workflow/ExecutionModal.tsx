"use client";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  node: any;
  onNext: () => void;
}

export default function ExecutionModal({
  isOpen,
  onClose,
  node,
  onNext,
}: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-[700px] rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-lg font-semibold">Workflow Execution</h2>

          <button onClick={onClose} className="text-gray-500">
            ✕
          </button>
        </div>

        <div className="p-6">
            <div>
  Current Node Type:
  {node?.type}
</div>
         {node?.type === "start" && (
  <div className="space-y-4">

    <div className="text-lg font-semibold">
      Start Workflow
    </div>

    <div className="text-gray-500">
      Click Start to begin execution
    </div>

    <button
      onClick={onNext}
      className="
        bg-green-600
        text-white
        px-4
        py-2
        rounded-lg
      "
    >
      Start
    </button>

  </div>
)}
        </div>
      </div>
    </div>
  );
}
