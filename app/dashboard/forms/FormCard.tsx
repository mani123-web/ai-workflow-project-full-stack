"use client";

import Link from "next/link";

interface Props {
  form: any;
}

export default function FormCard({ form }: Props) {
  const deleteForm = async (formId: string) => {
    const confirmed = window.confirm("Delete form?");

    if (!confirmed) return;

    const res = await fetch(`/api/forms/${formId}`, {
      method: "DELETE",
    });

    const result = await res.json();

    if (result.success) {
      window.location.reload();
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-white">
      <h2 className="font-semibold">{form.name}</h2>

      <p className="text-sm text-slate-500">{form.description}</p>

      <div className="flex gap-2 mt-3">
        <Link
          href={`/dashboard/forms/${form._id}`}
          className="px-3 py-2 bg-blue-600 text-white rounded-lg"
        >
          Edit
        </Link>

        <button
          onClick={() => deleteForm(form._id)}
          className="px-3 py-2 bg-red-500 text-white rounded-lg"
        >
          Delete
        </button>
        <Link
          href={`/forms/${form._id}`}
          className="px-3 py-2 bg-green-600 text-white rounded-lg"
        >
          Open Form
        </Link>
        
        {/*<Link
          href={`/dashboard/forms/${form._id}/responses`}
          className="px-3 py-2 border-2 bg-yellow-800 text-black rounded-lg"
        >
          Responses
        </Link>

        */}
      </div>
    </div>
  );
}
