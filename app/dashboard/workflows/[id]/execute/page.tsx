"use client";
import { useParams, useRouter } from "next/navigation";
import ExecutionModal from "@/components/workflow/ExecutionModal";

export default function ExecutePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  return (
    <ExecutionModal
      isOpen={true}
      onClose={() => router.push(`/dashboard/workflows/${id}`)}
      workflowId={id}
    />
  );
}
