import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Workflow from "@/models/Workflow";
import WorkflowExecution from "@/models/WorkflowExecution";
import UploadedFile from "@/models/UploadedFile";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  const initials =
    session?.user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase() ?? "U";

  await connectDB();
  const userId = session?.user?.id ?? "";
  const [workflowCount, executionCount, fileCount] = await Promise.all([
    Workflow.countDocuments({ userId }),
    WorkflowExecution.countDocuments({ userId }),
    UploadedFile.countDocuments({ userId }),
  ]);

  const stats = [
    { label: "Total Workflows", value: workflowCount },
    { label: "Executions", value: executionCount },
    { label: "Files", value: fileCount },
  ];

  return (
    <div className="w-full space-y-6">
      {/* Welcome */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-full bg-slate-900 flex items-center justify-center text-white font-semibold text-sm sm:text-lg">
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
              Welcome back, {session?.user?.name ?? "User"}
            </h1>

            <p className="text-xs sm:text-sm text-slate-500 truncate">
              {session?.user?.email}
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm"
          >
            <p className="text-xs sm:text-sm text-slate-500 mb-2">{stat.label}</p>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
