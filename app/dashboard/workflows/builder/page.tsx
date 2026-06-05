"use client";

import WorkflowCanvas from "@/components/workflow/WorkflowCanvas";

export default function WorkflowBuilderPage() {
  return (
    <div className="h-[calc(100vh-120px)]">
      <WorkflowCanvas />
    </div>
  );
}