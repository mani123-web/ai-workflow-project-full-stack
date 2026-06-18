"use client";

import { useState } from "react";
import PromptsDataTable from "./PromptsDataTable";
import CreatePromptButton from "@/components/prompts/CreatePromptButton";

export default function PromptsPage() {
  return (
    <div className="min-h-screen p-6">
      <PromptsDataTable />
    </div>
  );
}