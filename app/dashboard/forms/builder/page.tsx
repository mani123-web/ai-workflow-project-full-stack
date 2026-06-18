import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import FormBuilder from "@/components/forms/FormBuilder";
import AccessDenied from "@/components/shared/AccessDenied";
import { redirect } from "next/navigation";

export default async function FormBuilderPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  // Get user from database to check role using email instead of id
  await connectDB();
  const user = await User.findOne({ email: session.user.email });
  const isAdmin = user?.role === 'admin';

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-sky-50 p-6">
        <h1 className="text-2xl font-bold mb-6">Form Builder</h1>
        <AccessDenied message="You don't have access to create forms" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-50">
      <h1 className="text-2xl font-bold m-2 p-3">
        Form Builder
      </h1>
      <FormBuilder />
    </div>
  );
}