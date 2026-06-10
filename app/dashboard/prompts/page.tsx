"use client";

import { useState } from "react";
import PromptBuilder from "@/components/prompts/PromptBuilder";
import PromptList from "@/components/prompts/PromptList";

export default function PromptsPage() {
  const [
    refreshKey,
    setRefreshKey,
  ] = useState(0);

  return (
    <div className="min-h-screen p-2 m-2 bg-sky-50 ">

      <PromptBuilder
        onSaved={() =>
          setRefreshKey(
            (prev) =>
              prev + 1
          )
        }
      />

      <PromptList
        refreshKey={
          refreshKey
        }
      />

    </div>
  );
}