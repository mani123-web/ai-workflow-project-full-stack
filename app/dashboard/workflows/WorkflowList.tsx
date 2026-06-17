"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface Props {
  workflows: any[];
}

export default function WorkflowList({
  workflows,
}: Props) {
  const router = useRouter();

  const deleteWorkflow = async (
    workflowId: string
  ) => {
    const confirmed =
      window.confirm(
        "Delete workflow?"
      );

    if (!confirmed) return;

    try {
      const res =
        await fetch(
          `/api/workflows/${workflowId}`,
          {
            method: "DELETE",
          }
        );

      const result =
        await res.json();

      if (result.success) {
        router.refresh();
      }
    } catch (error) {
      console.error(error);
      alert("Delete Failed");
    }
  };

  return (
    <div className="space-y-3">
      {workflows.map(
        (workflow: any) => (
          <div
            key={workflow._id}
            className="border rounded-lg p-4 bg-white"
          >
            <h2 className="font-semibold">
              {workflow.name}
            </h2>

            <p className="text-sm text-slate-500">
              {workflow.type}
            </p>

            <div className="flex gap-2 mt-3">
              <Link
                href={`/dashboard/workflows/${workflow._id}`}
                className="px-3 py-2 bg-gray-600 text-white rounded-lg"
              >
                Open
              </Link>

              <button
                onClick={() =>
                  deleteWorkflow(
                    workflow._id
                  )
                }
                className="px-3 py-2 bg-gray-700 text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}