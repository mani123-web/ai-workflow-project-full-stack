import { connectDB } from "@/lib/mongodb";
import Form from "@/models/Form";
import FormRenderer from "@/components/forms/FormRenderer";

export default async function PublicFormPage({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {
  const { id } = await params;

  await connectDB();
  const rawForm = await Form.findById(id).lean();
  const form = JSON.parse(JSON.stringify(rawForm));

  if (!form) {
    return <div>Form not found</div>;
  }

  return (
    <div className="bg-gray-50 rounded-xl border border-gray-200 p-3 space-y-3 min-h-screen">
      <div className="max-w-xl  mx-auto p-5 m-3 border-2 border-gray-200 rounded-xl">
        <h3 className="text-2xl font-bold  mb-2">{form.name}</h3>

        <p className="text-slate-500 mb-6">{form.description}</p>

        <FormRenderer  formId={id} fields={form.fields} />
      </div>
    </div>
  );
}
