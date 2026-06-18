import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Workflow from "@/models/Workflow";
import WorkflowList from "./WorkflowList";
import { redirect } from "next/navigation";
import CreateWorkflowButton from "@/components/workflow/CreateWorkflowButton";

export default async function WorkflowsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  await connectDB();

  const workflows =
    await Workflow.find({ userId: session.user.id })
      .sort({
        createdAt: -1,
      })
      .lean();

  return (
    <div className="min-h-screen space-y-3 m-2 p-5 ">
      <div className="flex items-center justify-between">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold truncate pr-4">
          Workflows
        </h1>
        <CreateWorkflowButton />
      </div>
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