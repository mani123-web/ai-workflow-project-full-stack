"use client";

import { useRouter } from "next/navigation";
import DataTable, { Column, ActionButton } from "@/components/shared/DataTable";
import CreateWorkflowButton from "@/components/workflow/CreateWorkflowButton";

interface Props {
  workflows: any[];
}

export default function WorkflowsDataTable({ workflows }: Props) {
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
      key: "type",
      label: "WORKFLOW TYPE",
      render: (value) => (
        <div className="text-sm text-gray-500">{value || "hybrid"}</div>
      )
    },
  ];

  const handleDelete = async (workflow: any) => {
    const confirmed = window.confirm("Delete workflow?");
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/workflows/${workflow._id}`, {
        method: "DELETE",
      });

      const result = await res.json();
      if (result.success) {
        router.refresh();
      }
    } catch (error) {
      console.error(error);
      alert("Delete Failed");
    }
  };

  const handleBulkDelete = async (ids: string[]) => {
    const confirmed = window.confirm(`Delete ${ids.length} workflow(s)?`);
    if (!confirmed) return;

    try {
      const res = await fetch('/api/workflows', {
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

  const handleEdit = (workflow: any) => {
    router.push(`/dashboard/workflows/${workflow._id}`);
  };

  const handleView = (workflow: any) => {
    router.push(`/dashboard/workflows/${workflow._id}`);
  };

  const handleExecute = (workflow: any) => {
    router.push(`/dashboard/workflows/${workflow._id}/execute`);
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
      label: "Open",
      onClick: handleView,
    },
    {
      icon: "execute",
      label: "Run Workflow",
      onClick: handleExecute,
    }
  ];

  return (
    <DataTable
      data={workflows}
      columns={columns}
      actions={actions}
      searchPlaceholder="Search workflows..."
      title="Workflows"
      createButton={<CreateWorkflowButton />}
      itemsPerPage={7}
      onBulkDelete={handleBulkDelete}
    />
  );
}