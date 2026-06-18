"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import DataTable, { Column, ActionButton } from "@/components/shared/DataTable";
import CreatePromptButton from "@/components/prompts/CreatePromptButton";

export default function PromptsDataTable() {
  const [prompts, setPrompts] = useState<any[]>([]);
  const router = useRouter();

  const loadPrompts = async () => {
    const res = await fetch("/api/prompts");
    const result = await res.json();
    if (result.success) {
      setPrompts(result.data);
    }
  };

  useEffect(() => {
    loadPrompts();
  }, []);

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
      key: "variables",
      label: "PROMPT VARIABLES",
      render: (value) => (
        <div className="text-sm text-gray-500">
          {value?.join(", ") || "No variables"}
        </div>
      )
    },
  ];

  const handleDelete = async (prompt: any) => {
    const confirmed = confirm("Delete Prompt?");
    if (!confirmed) return;

    await fetch(`/api/prompts/${prompt._id}`, {
      method: "DELETE",
    });
    loadPrompts();
  };

  const handleBulkDelete = async (ids: string[]) => {
    const confirmed = window.confirm(`Delete ${ids.length} prompt(s)?`);
    if (!confirmed) return;

    try {
      const res = await fetch('/api/prompts', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ids }),
      });

      const result = await res.json();
      if (result.success) {
        loadPrompts();
      } else {
        alert(result.message || 'Delete failed');
      }
    } catch (error) {
      console.error(error);
      alert('Delete failed');
    }
  };

  const handleEdit = (prompt: any) => {
    router.push(`/dashboard/prompts/${prompt._id}`);
  };

  const handleView = (prompt: any) => {
    router.push(`/dashboard/prompts/${prompt._id}`);
  };

  const handleExecute = (prompt: any) => {
    router.push(`/dashboard/prompts/execute/${prompt._id}`);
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
    },
    {
      icon: "execute",
      label: "Execute",
      onClick: handleExecute,
    }
  ];

  return (
    <DataTable
      data={prompts}
      columns={columns}
      actions={actions}
      searchPlaceholder="Search prompts..."
      title="Saved Prompts"
      createButton={<CreatePromptButton />}
      itemsPerPage={7}
      onBulkDelete={handleBulkDelete}
    />
  );
}