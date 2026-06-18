import FormBuilder from "@/components/forms/FormBuilder";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import AccessDenied from "@/components/shared/AccessDenied";

export default async function FormEditor({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {
  const { id } = await params;
  
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  await connectDB();
  const user = await User.findOne({ email: session.user.email });
  const isAdmin = user?.role === "admin";

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-sky-50 p-6">
        <h1 className="text-2xl font-bold mb-6">Edit Form</h1>
        <AccessDenied message="You don't have access to edit forms. Only admin users can edit forms." />
      </div>
    );
  }

  return (
    <FormBuilder
      formId={id}
    />
  );
}