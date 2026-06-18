"use client";

import { useState } from "react";
import PromptBuilder from "@/components/prompts/PromptBuilder";
import PromptList from "@/components/prompts/PromptList";
import CreatePromptButton from "@/components/prompts/CreatePromptButton";

export default function PromptsPage() {
  const [
    refreshKey,
    setRefreshKey,
  ] = useState(0);

  return (
    <div className="min-h-screen p-2 m-2">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold truncate pr-4">Saved Prompts</h1>
        <CreatePromptButton />
      </div>
      <PromptList
        refreshKey={
          refreshKey
        }
      />
    </div>
  );
}