import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Form from "@/models/Form";
import FormCard from "./FormCard";
import { redirect } from "next/navigation";

export default async function FormsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  await connectDB();
  const rawForms = await Form.find({ userId: session.user.id }).sort({ createdAt: -1 }).lean();
  const forms = JSON.parse(JSON.stringify(rawForms));


  return (
    <div className="p-6 space-y-4 min-h-screen bg-sky-50">

      <div className="flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          Forms
        </h1>

        <Link
          href="/dashboard/forms/builder"
          className="px-4 py-2 bg-slate-900 text-white rounded-lg"
        >
          Create Form
        </Link>

      </div>

      {
  forms.map(
    (form: any) => (
      <FormCard
        key={form._id}
        form={form}
      />
    )
  )
}
    </div>
  );
}