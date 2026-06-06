import { connectDB } from "@/lib/mongodb";
import Workflow from "@/models/Workflow";
import WorkflowList from "./WorkflowList";

export default async function WorkflowsPage() {
  await connectDB();

  const workflows =
    await Workflow.find()
      .sort({
        createdAt: -1,
      })
      .lean();

  return (
    <div className="min-h-screen space-y-3 m-2 p-5 bg-sky-50">
      <h1 className="text-2xl font-bold">
        Workflows
      </h1>

      <WorkflowList
        workflows={JSON.parse(
          JSON.stringify(
            workflows
          )
        )}
      />
    </div>
  );
}