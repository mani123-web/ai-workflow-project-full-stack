"use client";

import { useState } from "react";
import { MagnifyingGlassIcon, PencilIcon, TrashIcon, EyeIcon, PlayIcon } from "@heroicons/react/24/outline";

export interface Column {
  key: string;
  label: string;
  render?: (value: any, item: any) => React.ReactNode;
}

export interface ActionButton {
  icon: "edit" | "delete" | "view" | "execute";
  label: string;
  onClick: (item: any) => void;
  className?: string;
}

interface DataTableProps {
  data: any[];
  columns: Column[];
  actions?: ActionButton[];
  searchPlaceholder?: string;
  title?: string;
  createButton?: React.ReactNode;
  itemsPerPage?: number;
  onBulkDelete?: (ids: string[]) => void;
}

export default function DataTable({
  data,
  columns,
  actions = [],
  searchPlaceholder = "Search",
  title,
  createButton,
  itemsPerPage = 7,
  onBulkDelete
}: DataTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  // Filter data based on search term
  const filteredData = data.filter(item =>
    columns.some(column => {
      const value = item[column.key];
      return value?.toString().toLowerCase().includes(searchTerm.toLowerCase());
    })
  );

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handleItemSelect = (itemId: string, checked: boolean) => {
    if (checked) {
      setSelectedItems(prev => [...prev, itemId]);
    } else {
      setSelectedItems(prev => prev.filter(id => id !== itemId));
    }
  };

  const handleBulkDelete = () => {
    if (selectedItems.length > 0 && onBulkDelete) {
      onBulkDelete(selectedItems);
      setSelectedItems([]);
    }
  };

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case "edit":
        return <PencilIcon className="w-4 h-4" />;
      case "delete":
        return <TrashIcon className="w-4 h-4" />;
      case "view":
        return <EyeIcon className="w-4 h-4" />;
      case "execute":
        return <PlayIcon className="w-4 h-4" />;
      default:
        return <EyeIcon className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-white">
      {/* Header */}
      {(title || createButton) && (
        <div className="flex justify-between items-center mb-6">
          {title && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
              <p className="text-sm text-gray-600 mt-1">
                Design and organize standard and custom form templates to streamline the creation and of Proposals and Policies.
              </p>
            </div>
          )}
          {createButton}
        </div>
      )}

      {/* Search Bar */}
      <div className="flex justify-between items-center mb-4">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-green-500 focus:border-green-500"
          />
        </div>
        {selectedItems.length > 0 && (
          <button 
            onClick={handleBulkDelete}
            className="ml-4 p-2 text-red-500 hover:text-red-700 transition-colors"
            title="Delete selected items"
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-hidden border border-gray-200 rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="w-12 px-6 py-3">
                {/* Header checkbox removed as requested */}
              </th>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {column.label}
                </th>
              ))}
              {actions.length > 0 && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.map((item, index) => (
              <tr key={item._id || item.id || index} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item._id || item.id)}
                    onChange={(e) => handleItemSelect(item._id || item.id, e.target.checked)}
                    className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                  />
                </td>
                {columns.map((column) => (
                  <td key={column.key} className="px-6 py-4 whitespace-nowrap">
                    {column.render ? (
                      column.render(item[column.key], item)
                    ) : (
                      <span className="text-sm text-gray-900">
                        {item[column.key] || "-"}
                      </span>
                    )}
                  </td>
                ))}
                {actions.length > 0 && (
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      {actions.map((action, actionIndex) => (
                        <button
                          key={actionIndex}
                          onClick={() => action.onClick(item)}
                          className={`p-2 text-gray-400 hover:text-gray-600 transition-colors ${action.className || ""}`}
                          title={action.label}
                        >
                          {getIcon(action.icon)}
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2 mt-4">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50"
          >
            ←
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 text-sm rounded ${
                currentPage === page
                  ? "bg-green-500 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          ))}
          
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}