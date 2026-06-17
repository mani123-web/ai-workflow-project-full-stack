import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Workflow from "@/models/Workflow";
import WorkflowList from "./WorkflowList";
import { redirect } from "next/navigation";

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