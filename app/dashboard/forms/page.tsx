import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Form from "@/models/Form";
import User from "@/models/User";
import { redirect } from "next/navigation";
import FormsDataTable from "./FormsDataTable";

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
    <div className="p-6 min-h-screen">
      <FormsDataTable forms={forms} isAdmin={isAdmin} />
    </div>
  );
}