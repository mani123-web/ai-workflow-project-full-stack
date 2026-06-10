"use client";

import { useState } from "react";

interface Props {
  content: string;
  variables: string[];
}

export default function PromptTester({
  content,
  variables,
}: Props) {
  const [values, setValues] =
    useState<Record<string, string>>(
      {}
    );

  const preview =
    content.replace(
      /{{(.*?)}}/g,
      (_, key) =>
        values[
          key.trim()
        ] || ""
    );

  return (
    <div className="border rounded-xl p-5 bg-white">

      <h3 className="font-semibold mb-4">
        Test Prompt
      </h3>

      <div className="space-y-3">

        {variables.map(
          (variable) => (
            <input
              key={variable}
              type="text"
              placeholder={variable}
              value={
                values[
                  variable
                ] || ""
              }
              onChange={(e) =>
                setValues(
                  (
                    prev
                  ) => ({
                    ...prev,
                    [variable]:
                      e.target
                        .value,
                  })
                )
              }
              className="w-full border rounded-lg p-2"
            />
          )
        )}

      </div>

      <div className="mt-5">

        <h4 className="font-medium mb-2">
          Preview
        </h4>

        <pre className="bg-slate-100 p-4 rounded-lg whitespace-pre-wrap text-sm">
          {preview}
        </pre>

      </div>

    </div>
  );
}