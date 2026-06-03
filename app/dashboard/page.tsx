import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  const initials = session?.user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() ?? "U";

  return (
    <main className="min-h-screen bg-sky-50 border-2 border-slate-100 p-5 m-1">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            {session?.user?.name ?? "User"}
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {session?.user?.email}
          </p>
        </div>
      </div>

    </main>
  );
}