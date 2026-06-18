import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Form from "@/models/Form";
import User from "@/models/User";
import FormCard from "./FormCard";
import CreateFormButton from "@/components/forms/CreateFormButton";
import { redirect } from "next/navigation";

export default async function FormsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  // Get user from database to check role using email
  await connectDB();
  const user = await User.findOne({ email: session.user.email });
  const isAdmin = user?.role === 'admin';

  // Show ALL forms, not just user's forms
  const rawForms = await Form.find({}).sort({ createdAt: -1 }).lean();
  const forms = JSON.parse(JSON.stringify(rawForms));

  return (
    <div className="p-6 space-y-4 min-h-screen bg-sky-50">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          Forms
        </h1>
        <CreateFormButton isAdmin={isAdmin} />
      </div>

      {forms.map((form: any) => (
        <FormCard
          key={form._id}
          form={form}
          isAdmin={isAdmin}
        />
      ))}
    </div>
  );
}