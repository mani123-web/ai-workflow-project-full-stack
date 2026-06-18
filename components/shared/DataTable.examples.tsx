/**
 * DataTable Component Usage Examples
 * 
 * This file demonstrates how to use the reusable DataTable component
 * across different pages (Forms, Prompts, Workflows)
 */

import DataTable, { Column, ActionButton } from '@/components/shared/DataTable';

// ============================================
// 1. FORMS EXAMPLE
// ============================================

export function FormsExample({ forms, isAdmin }: { forms: any[], isAdmin: boolean }) {
  const formsColumns: Column[] = [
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
      label: "Line of Business",
      render: (value) => (
        <div className="text-sm text-gray-500">{value || "General"}</div>
      )
    },
    {
      key: "userId",
      label: "Carrier",
      render: () => (
        <div className="text-sm text-gray-500">National Insurance</div>
      )
    }
  ];

  const formsActions: ActionButton[] = [
    {
      icon: "edit",
      label: "Edit",
      onClick: (form) => console.log("Edit form:", form),
    },
    {
      icon: "delete", 
      label: "Delete",
      onClick: (form) => console.log("Delete form:", form),
    },
    {
      icon: "view",
      label: "View",
      onClick: (form) => console.log("View form:", form),
    }
  ];

  return (
    <DataTable
      data={forms}
      columns={formsColumns}
      actions={formsActions}
      searchPlaceholder="Search forms..."
      title="Form Templates"
      createButton={<button className="bg-green-500 text-white px-4 py-2 rounded">+ New Form Template</button>}
      itemsPerPage={7}
    />
  );
}

// ============================================
// 2. PROMPTS EXAMPLE
// ============================================

export function PromptsExample({ prompts }: { prompts: any[] }) {
  const promptsColumns: Column[] = [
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
      label: "Line of Business",
      render: (value) => (
        <div className="text-sm text-gray-500">
          {value?.join(", ") || "No variables"}
        </div>
      )
    },
    {
      key: "version",
      label: "Carrier", 
      render: (value) => (
        <div className="text-sm text-gray-500">{value || "v1.0"}</div>
      )
    }
  ];

  const promptsActions: ActionButton[] = [
    {
      icon: "edit",
      label: "Edit",
      onClick: (prompt) => console.log("Edit prompt:", prompt),
    },
    {
      icon: "delete",
      label: "Delete", 
      onClick: (prompt) => console.log("Delete prompt:", prompt),
    },
    {
      icon: "view",
      label: "Execute",
      onClick: (prompt) => console.log("Execute prompt:", prompt),
    }
  ];

  return (
    <DataTable
      data={prompts}
      columns={promptsColumns}
      actions={promptsActions}
      searchPlaceholder="Search prompts..."
      title="Saved Prompts"
      createButton={<button className="bg-green-500 text-white px-4 py-2 rounded">+ New Prompt</button>}
      itemsPerPage={7}
    />
  );
}

// ============================================
// 3. WORKFLOWS EXAMPLE
// ============================================

export function WorkflowsExample({ workflows }: { workflows: any[] }) {
  const workflowsColumns: Column[] = [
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
      label: "Line of Business",
      render: (value) => (
        <div className="text-sm text-gray-500">{value || "General"}</div>
      )
    },
    {
      key: "status",
      label: "Carrier",
      render: () => (
        <div className="text-sm text-gray-500">National Insurance</div>
      )
    }
  ];

  const workflowsActions: ActionButton[] = [
    {
      icon: "edit",
      label: "Edit",
      onClick: (workflow) => console.log("Edit workflow:", workflow),
    },
    {
      icon: "delete",
      label: "Delete",
      onClick: (workflow) => console.log("Delete workflow:", workflow),
    },
    {
      icon: "view",
      label: "Open",
      onClick: (workflow) => console.log("Open workflow:", workflow),
    }
  ];

  return (
    <DataTable
      data={workflows}
      columns={workflowsColumns}
      actions={workflowsActions}
      searchPlaceholder="Search workflows..."
      title="Workflows"
      createButton={<button className="bg-green-500 text-white px-4 py-2 rounded">+ New Workflow</button>}
      itemsPerPage={7}
    />
  );
}

// ============================================
// 4. CUSTOM EXAMPLE (Any Data Type)
// ============================================

export function CustomDataExample({ data }: { data: any[] }) {
  const customColumns: Column[] = [
    {
      key: "id",
      label: "ID",
      render: (value) => (
        <div className="text-sm font-mono text-gray-700">{value}</div>
      )
    },
    {
      key: "title",
      label: "Title",
      render: (value) => (
        <div className="text-sm font-medium text-gray-900">{value}</div>
      )
    },
    {
      key: "status",
      label: "Status",
      render: (value) => (
        <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
          value === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    }
  ];

  const customActions: ActionButton[] = [
    {
      icon: "view",
      label: "View Details",
      onClick: (item) => console.log("View item:", item),
    },
    {
      icon: "edit",
      label: "Edit Item",
      onClick: (item) => console.log("Edit item:", item),
    }
  ];

  return (
    <DataTable
      data={data}
      columns={customColumns}
      actions={customActions}
      searchPlaceholder="Search items..."
      title="Custom Data Table"
      createButton={<button className="bg-blue-500 text-white px-4 py-2 rounded">+ Add Item</button>}
      itemsPerPage={10}
    />
  );
}

/**
 * HOW TO USE:
 * 
 * 1. Import the DataTable component and types:
 *    import DataTable, { Column, ActionButton } from '@/components/shared/DataTable';
 * 
 * 2. Define your columns:
 *    const columns: Column[] = [
 *      {
 *        key: "fieldName", // field from your data object
 *        label: "Display Name", // column header
 *        render: (value, item) => <CustomComponent value={value} item={item} /> // optional custom renderer
 *      }
 *    ];
 * 
 * 3. Define your actions:
 *    const actions: ActionButton[] = [
 *      {
 *        icon: "edit" | "delete" | "view" | "execute",
 *        label: "Button Label",
 *        onClick: (item) => handleAction(item)
 *      }
 *    ];
 * 
 * 4. Use the DataTable:
 *    <DataTable
 *      data={yourData}
 *      columns={columns}
 *      actions={actions}
 *      searchPlaceholder="Search..."
 *      title="Page Title"
 *      createButton={<YourCreateButton />}
 *      itemsPerPage={7}
 *    />
 */