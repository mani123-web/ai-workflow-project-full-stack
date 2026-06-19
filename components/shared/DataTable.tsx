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
        return <PencilIcon className="w-5 h-5" />;
      case "delete":
        return <TrashIcon className="w-5 h-5" />;
      case "view":
        return <EyeIcon className="w-5 h-5" />;
      case "execute":
        return <PlayIcon className="w-5 h-5" />;
      default:
        return <EyeIcon className="w-5 h-5" />;
    }
  };

  return (
    <div className="bg-white p-4 sm:p-6">
      {/* Header */}
      {(title || createButton) && (
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
          {title && (
            <div className="min-w-0 flex-1">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">{title}</h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                Design and organize standard and custom form templates to streamline the creation and of Proposals and Policies.
              </p>
            </div>
          )}
          <div className="shrink-0">
            {createButton}
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="block w-full pl-9 sm:pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-green-500 focus:border-green-500"
          />
        </div>
        {selectedItems.length > 0 && (
          <button 
            onClick={handleBulkDelete}
            className="p-2 text-red-500 hover:text-red-700 transition-colors self-start sm:self-center"
            title="Delete selected items"
          >
            <TrashIcon className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <div className="max-h-[70vh] overflow-y-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-200 sticky top-0">
              <tr>
                <th className="w-8 sm:w-12 px-3 sm:px-6 py-3">
                  {/* Header checkbox removed as requested */}
                </th>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap"
                  >
                    {column.label}
                  </th>
                ))}
                {actions.length > 0 && (
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedData.map((item, index) => (
                <tr key={item._id || item.id || index} className="hover:bg-gray-50">
                  <td className="px-3 sm:px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item._id || item.id)}
                      onChange={(e) => handleItemSelect(item._id || item.id, e.target.checked)}
                      className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                    />
                  </td>
                  {columns.map((column) => (
                    <td key={column.key} className="px-3 sm:px-6 py-4">
                      <div className="max-w-xs sm:max-w-none">
                        {column.render ? (
                          column.render(item[column.key], item)
                        ) : (
                          <span className="text-xs sm:text-sm text-gray-900 break-words">
                            {item[column.key] || "-"}
                          </span>
                        )}
                      </div>
                    </td>
                  ))}
                  {actions.length > 0 && (
                    <td className="px-3 sm:px-6 py-4">
                      <div className="flex flex-wrap gap-1 sm:space-x-2 sm:gap-0">
                        {actions.map((action, actionIndex) => (
                          <button
                            key={actionIndex}
                            onClick={() => action.onClick(item)}
                            className={`p-1.5 sm:p-2 text-gray-400 hover:text-gray-600 transition-colors ${action.className || ""}`}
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
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-1 sm:space-x-2 mt-4 px-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 text-sm"
          >
            ←
          </button>
          
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let page;
            if (totalPages <= 5) {
              page = i + 1;
            } else if (currentPage <= 3) {
              page = i + 1;
            } else if (currentPage >= totalPages - 2) {
              page = totalPages - 4 + i;
            } else {
              page = currentPage - 2 + i;
            }
            
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-2 sm:px-3 py-1 text-xs sm:text-sm rounded ${
                  currentPage === page
                    ? "bg-green-500 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            );
          })}
          
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 text-sm"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}