import Link from "next/link";
import { connectDB } from "@/lib/mongodb";
import Workflow from "@/models/Workflow";

export default async function WorkflowsPage() {
  await connectDB();

  const workflows =
    await Workflow.find()
      .sort({
        createdAt: -1,
      })
      .lean();
      const deleteWorkflow =
  async (
    workflowId: string
  ) => {
    const confirmed =
      window.confirm(
        "Delete workflow?"
      );

    if (!confirmed)
      return;

    const res =
      await fetch(
        `/api/workflows/${workflowId}`,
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
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen space-y-3 m-2 p-5 bg-sky-50">
      <h1 className="text-2xl font-bold">
        Workflows
      </h1>

      {workflows.map(
        (workflow: any) => (
          <Link
            key={workflow._id}
            href={`/dashboard/workflows/${workflow._id}`}
            className="block border rounded-lg p-4 bg-white"
          >
            <h2 className="font-semibold">
              {workflow.name}
            </h2>

            <p className="text-sm text-slate-500">
              {workflow.type}
            </p>
          </Link>
        )
      )}
    </div>
  );
}