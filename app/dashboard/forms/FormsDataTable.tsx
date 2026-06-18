"use client";

import { useRouter } from "next/navigation";
import DataTable, { Column, ActionButton } from "@/components/shared/DataTable";
import CreateFormButton from "@/components/forms/CreateFormButton";

interface Props {
  forms: any[];
  isAdmin: boolean;
}

export default function FormsDataTable({ forms, isAdmin }: Props) {
  const router = useRouter();

  const columns: Column[] = [
    {
      key: "name",
      label: "Template Name",
      render: (value) => (
        <div className="text-sm font-medium text-gray-900">{value}</div>
      )
    },
    {
      key: "createdAt",
      label: "Created Date",
      render: (value) => (
        <div className="text-sm text-gray-500">
          {new Date(value).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short", 
            day: "numeric"
          })}
        </div>
      )
    },
    {
      key: "description",
      label: "FORM TYPE",
      render: (value) => (
        <div className="text-sm text-gray-500">{value || "__"}</div>
      )
    },
  ];

  const handleDelete = async (form: any) => {
    if (!isAdmin) {
      alert("You don't have access to delete forms. Only admin users can delete forms.");
      return;
    }
    
    const confirmed = window.confirm("Delete form?");
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/forms/${form._id}`, {
        method: "DELETE",
      });

      const result = await res.json();
      if (result.success) {
        router.refresh();
      }
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  const handleBulkDelete = async (ids: string[]) => {
    if (!isAdmin) {
      alert("You don't have access to delete forms. Only admin users can delete forms.");
      return;
    }

    const confirmed = window.confirm(`Delete ${ids.length} form(s)?`);
    if (!confirmed) return;

    try {
      const res = await fetch('/api/forms', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ids }),
      });

      const result = await res.json();
      if (result.success) {
        router.refresh();
      } else {
        alert(result.message || 'Delete failed');
      }
    } catch (error) {
      console.error(error);
      alert('Delete failed');
    }
  };

  const handleEdit = (form: any) => {
    if (!isAdmin) {
      alert("You don't have access to edit forms. Only admin users can edit forms.");
      return;
    }
    router.push(`/dashboard/forms/${form._id}`);
  };

  const handleView = (form: any) => {
    router.push(`/forms/${form._id}`);
  };

  const actions: ActionButton[] = [
    {
      icon: "edit",
      label: "Edit",
      onClick: handleEdit,
    },
    {
      icon: "delete", 
      label: "Delete",
      onClick: handleDelete,
    },
    {
      icon: "view",
      label: "View",
      onClick: handleView,
    }
  ];

  return (
    <DataTable
      data={forms}
      columns={columns}
      actions={actions}
      searchPlaceholder="Search forms..."
      title="Form Templates"
      createButton={<CreateFormButton isAdmin={isAdmin} />}
      itemsPerPage={7}
      onBulkDelete={isAdmin ? handleBulkDelete : undefined}
    />
  );
}