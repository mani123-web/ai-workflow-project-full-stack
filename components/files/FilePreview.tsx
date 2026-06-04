"use client";

import {
  X,
  FileText,
} from "lucide-react";

interface FilePreviewProps {
  fileUrl: string;
  fileName: string;
  open: boolean;
  onClose: () => void;
}

export default function FilePreview({
  fileUrl,
  fileName,
  open,
  onClose,
}: FilePreviewProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-6xl h-[90vh] flex flex-col overflow-hidden shadow-xl">
        
        <div className="border-b px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText size={18} />
            <span className="font-medium">
              {fileName}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1">
          <iframe
            src={fileUrl}
            className="w-full h-full"
            title={fileName}
          />
        </div>
      </div>
    </div>
  );
}