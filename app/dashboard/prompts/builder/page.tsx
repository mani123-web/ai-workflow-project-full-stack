"use client";

import { useState } from "react";
import PromptBuilder from "@/components/prompts/PromptBuilder";

export default function PromptsBuilderPage() {
  const [
    refreshKey,
    setRefreshKey,
  ] = useState(0);

  return (
    <div className="min-h-screen p-2 m-2  ">

      <PromptBuilder
        onSaved={() =>
          setRefreshKey(
            (prev) =>
              prev + 1
          )
        }
      />
    </div>
  );
}