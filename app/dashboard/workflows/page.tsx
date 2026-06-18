import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Workflow from "@/models/Workflow";
import { redirect } from "next/navigation";
import WorkflowsDataTable from "./WorkflowsDataTable";

export default async function WorkflowsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  await connectDB();

  const workflows = await Workflow.find({ userId: session.user.id })
    .sort({ createdAt: -1 })
    .lean();

  return (
    <div className="min-h-screen p-6">
      <WorkflowsDataTable workflows={JSON.parse(JSON.stringify(workflows))} />
    </div>
  );
}