import Link from "next/link";
import { connectDB } from "@/lib/mongodb";
import Form from "@/models/Form";

export default async function FormsPage() {
  await connectDB();

  const forms =
    await Form.find()
      .sort({
        createdAt: -1,
      })
      .lean();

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

      {forms.map(
        (form: any) => (
          <div
            key={form._id}
            className="border rounded-lg p-4 bg-white"
          >
            <h2 className="font-semibold">
              {form.name}
            </h2>

            <p className="text-sm text-slate-500">
              {form.description}
            </p>

            <div className="flex gap-2 mt-3">

              <Link
                href={`/dashboard/forms/${form._id}`}
                className="px-3 py-2 bg-blue-600 text-white rounded-lg"
              >
                Edit
              </Link>

            </div>

          </div>
        )
      )}
    </div>
  );
}