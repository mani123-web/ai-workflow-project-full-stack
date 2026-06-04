"use client";

import { useEffect, useState } from "react";
import FilePreview from "./FilePreview";
interface UploadedFile {
  _id: string;
  originalName: string;
  cloudinaryUrl: string;
  size: number;
  createdAt: string;
}

export default function FileList() {
  const [previewOpen, setPreviewOpen] =
  useState(false);

const [selectedFile, setSelectedFile] =
  useState<any>(null);
  const [files, setFiles] =
    useState<UploadedFile[]>([]);

  const [loading, setLoading] =
    useState(true);

  const fetchFiles =
    async () => {
      try {
        const res =
          await fetch(
            "/api/files"
          );

        const result =
          await res.json();

        if (
          result.success
        ) {
          setFiles(
            result.data
          );
        }
      } catch (error) {
        console.error(
          error
        );
      } finally {
        setLoading(
          false
        );
      }
    };

  const deleteFile =
    async (id: string) => {
      const confirmed =
        window.confirm(
          "Delete this file?"
        );

      if (!confirmed)
        return;

      try {
        const res =
          await fetch(
            `/api/files/${id}`,
            {
              method:
                "DELETE",
            }
          );

        const result =
          await res.json();

        if (
          result.success
        ) {
          fetchFiles();
        } else {
          alert(
            result.message
          );
        }
      } catch {
        alert(
          "Delete failed"
        );
      }
    };

  useEffect(() => {
    fetchFiles();
  }, []);

  if (loading) {
    return (
      <div>
        Loading files...
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border p-6 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">
        Uploaded Files
      </h2>

      {files.length ===
      0 ? (
        <p className="text-slate-500">
          No files uploaded
        </p>
      ) : (
        <div className="space-y-3">
          {files.map(
            (file) => (
              <div
                key={
                  file._id
                }
                className="flex items-center justify-between border rounded-lg p-3"
              >
                <div>
                  <p className="font-medium">
                    {
                      file.originalName
                    }
                  </p>

                  <p className="text-sm text-slate-500">
                    {(
                      file.size /
                      1024
                    ).toFixed(
                      2
                    )}{" "}
                    KB
                  </p>
                </div>

                <div className="flex gap-2">
                <button
  onClick={() => {
    setSelectedFile(file);
    setPreviewOpen(true);
  }}
  className="px-3 py-2 rounded-lg border"
>
  Preview
</button>

                  <button
                    onClick={() =>
                      deleteFile(
                        file._id
                      )
                    }
                    className="px-3 py-2 rounded-lg bg-red-500 text-white"
                  >
                    Delete
                  </button>
                  <a
  href={file.cloudinaryUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="px-3 py-2 rounded-lg bg-slate-900 text-white"
>
  Download
</a>
                </div>
              </div>
            )
          )}
        </div>
      )}
      <FilePreview
  open={previewOpen}
  onClose={() =>
    setPreviewOpen(false)
  }
  fileUrl={
    selectedFile?.cloudinaryUrl || ""
  }
  fileName={
    selectedFile?.originalName || ""
  }
/>
    </div>
  );
}