"use client";

import { useState } from "react";

import FileUploader from "@/components/files/FileUploader";
import FileList from "@/components/files/FileList";

export default function FilesPage() {
  const [refreshKey, setRefreshKey] =
    useState(0);

  return (
    <div className="space-y-6 bg-sky-50 min-h-screen p-5 ">
      <FileUploader
        onUploadSuccess={() =>
          setRefreshKey(
            (prev) => prev + 1
          )
        }
      />

      <FileList
        key={refreshKey}
      />
    </div>
  );
}