"use client";

import Link from "next/link";

interface Props {
  form: any;
  isAdmin: boolean;
}

export default function FormCard({ form, isAdmin }: Props) {
  const deleteForm = async (formId: string) => {
    if (!isAdmin) {
      alert("You don't have access to delete forms. Only admin users can delete forms.");
      return;
    }
    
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

  const handleEditClick = (e: React.MouseEvent) => {
    if (!isAdmin) {
      e.preventDefault();
      alert("You don't have access to edit forms. Only admin users can edit forms.");
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-white ">
      <h2 className="font-semibold">{form.name}</h2>

      <p className="text-sm text-slate-500">{form.description}</p>

      <div className="flex gap-2 mt-3">
        <Link
          href={`/dashboard/forms/${form._id}`}
          onClick={handleEditClick}
          className={`px-3 py-2 text-white rounded-lg ${
            isAdmin ? "bg-gray-600 hover:bg-gray-700" : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Edit
        </Link>

        <button
          onClick={() => deleteForm(form._id)}
          className={`px-3 py-2 text-white rounded-lg ${
            isAdmin ? "bg-gray-600 hover:bg-gray-700" : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Delete
        </button>
        
        <Link
          href={`/forms/${form._id}`}
          className="px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
        >
          Open Form
        </Link>
        
       
        <Link
          href={`/dashboard/forms/${form._id}/responses`}
          className="px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
        >
          Responses
        </Link>

        
      </div>
    </div>
  );
}
