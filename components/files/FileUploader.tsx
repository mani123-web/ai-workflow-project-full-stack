"use client";

import { useState } from "react";

interface FileUploaderProps {
  onUploadSuccess?: () => void;
}

export default function FileUploader({
  onUploadSuccess,
}: FileUploaderProps) {
  const [file, setFile] =
    useState<File | null>(null);

  const [loading, setLoading] =
    useState(false);

  const handleUpload = async () => {
    if (!file) return;

    const formData =
      new FormData();

    formData.append(
      "file",
      file
    );

    try {
      setLoading(true);

      const response =
        await fetch(
          "/api/files",
          {
            method: "POST",
            body: formData,
          }
        );

      const result =
        await response.json();

      if (!result.success) {
        alert(
          result.message
        );
        return;
      }

      alert(
        "PDF uploaded successfully"
      );

      setFile(null);

      onUploadSuccess?.();
    } catch (error) {
      alert(
        "Upload failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border p-6 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">
        Upload PDF
      </h2>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) =>
          setFile(
            e.target.files?.[0] ||
              null
          )
        }
        className="w-full border rounded-lg p-3"
      />

      {file && (
        <div className="mt-3 text-sm text-slate-600">
          {file.name}
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={
          !file || loading
        }
        className="mt-4 px-4 py-2 rounded-lg bg-slate-900 text-white disabled:opacity-50"
      >
        {loading
          ? "Uploading..."
          : "Upload PDF"}
      </button>
    </div>
  );
}