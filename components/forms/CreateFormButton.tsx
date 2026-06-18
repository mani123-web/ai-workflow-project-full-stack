"use client";

import Link from "next/link";

interface CreateFormButtonProps {
  isAdmin: boolean;
}

export default function CreateFormButton({ isAdmin }: CreateFormButtonProps) {
  if (isAdmin) {
    return (
      <Link
        href="/dashboard/forms/builder"
        className="px-4 py-2 bg-gray-600 text-white rounded-lg"
      >
        Create Form
      </Link>
    );
  }

  return (
    <button
      onClick={() => alert("You don't have access to create forms")}
      className="px-4 py-2 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed"
    >
      Create Form
    </button>
  );
}