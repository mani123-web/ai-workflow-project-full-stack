"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
interface Props {
  refreshKey: number;
}
export default function PromptList({refreshKey}:Props) {
  const [prompts, setPrompts] =
    useState<any[]>([]);
const router = useRouter();
  const loadPrompts =
    async () => {
      const res =
        await fetch(
          "/api/prompts"
        );

      const result =
        await res.json();

      if (
        result.success
      ) {
        setPrompts(
          result.data
        );
      }
    };

  const deletePrompt =
    async (
      id: string
    ) => {
      const confirmed =
        confirm(
          "Delete Prompt?"
        );

      if (!confirmed)
        return;

      await fetch(
        `/api/prompts/${id}`,
        {
          method:
            "DELETE",
        }
      );

      loadPrompts();
    };

useEffect(() => {
  loadPrompts();
}, [refreshKey]);

 return (
  <div className="bg-white m-3 shadow-lg border border-gray-200 rounded-2xl p-4">

    <h2 className="text-2xl font-bold text-gray-800 mb-6">
      Saved Prompts
    </h2>

    <div className="space-y-3">

      {prompts.map(
        (prompt) => (
          <div
            key={
              prompt._id
            }
            className="border border-gray-200 bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-200 rounded-xl p-5 flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">
                {
                  prompt.name
                }
              </h3>
               <h3 className="font-semibold text-gray-900 text-lg">
                {
                  prompt.version
                }
              </h3>

              <p className="text-sm text-gray-600 mt-1">
                Variables:
                {" "}
                {prompt.variables?.join(
                  ", "
                )}
              </p>
            </div>

            <div className="flex gap-3">

              <a
                href={`/dashboard/prompts/${prompt._id}`}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-800 text-white font-medium rounded-lg transition"
              >
                Edit
              </a>

              <button
                onClick={() =>
                  deletePrompt(
                    prompt._id
                  )
                }
                className="px-4 py-2 bg-gray-600 hover:bg-gray-800 text-white font-medium rounded-lg transition"
              >
                Delete
              </button>
              <button
  onClick={() =>
    router.push(
      `/dashboard/prompts/execute/${prompt._id}`
    )
  }
  className="px-4 py-2 bg-gray-600 hover:bg-gray-800 text-white font-medium rounded-lg transition"
>
  Execute
</button>

            </div>
          </div>
        )
      )}

    </div>
  </div>
);
}