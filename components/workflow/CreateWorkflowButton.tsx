"use client";

import Link from "next/link";
export default function CreateFormButton() {
    return (
      <Link
        href="/dashboard/workflows/builder"
        className="px-2 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 bg-gray-600 text-white rounded-lg text-xs sm:text-sm md:text-base whitespace-nowrap flex-shrink-0"
      >
        Create Workflow
      </Link>
    );
  }