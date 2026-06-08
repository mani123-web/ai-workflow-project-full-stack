import Link from "next/link";
import { connectDB } from "@/lib/mongodb";
import Form from "@/models/Form";
import FormCard from "./FormCard";

export default async function FormsPage() {
  await connectDB();
 const rawForms = await Form.find().sort({ createdAt: -1 }).lean();
  const forms = JSON.parse(JSON.stringify(rawForms)); // YE ADD KARO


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