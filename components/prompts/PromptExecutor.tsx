"use client";

import {
  useEffect,
  useState,
} from "react";

interface Props {
  promptId: string;
}

export default function PromptExecutor({
  promptId,
}: Props) {
  const [prompt, setPrompt] =
    useState<any>(null);

  const [values, setValues] =
    useState<
      Record<string, string>
    >({});

  const [response, setResponse] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    loadPrompt();
  }, []);

  const loadPrompt =
    async () => {
      const res =
        await fetch(
          `/api/prompts/${promptId}`
        );

      const result =
        await res.json();

      if (
        result.success
      ) {
        setPrompt(
          result.data
        );

        const vars:
          Record<
            string,
            string
          > = {};

        (
          result.data
            .variables ||
          []
        ).forEach(
          (
            variable: string
          ) => {
            vars[
              variable
            ] = "";
          }
        );

        setValues(vars);
      }
    };

  const executePrompt =
    async () => {
      try {
        setLoading(true);

        const res =
          await fetch(
            `/api/prompts/${promptId}/execute`,
            {
              method:
                "POST",

              headers:
                {
                  "Content-Type":
                    "application/json",
                },

              body:
                JSON.stringify(
                  {
                    variables:
                      values,
                  }
                ),
            }
          );

        const result =
          await res.json();

        if (
          result.success
        ) {
          setResponse(
            result.response
          );
        }
      } finally {
        setLoading(
          false
        );
      }
    };

  if (!prompt) {
    return (
      <div className="p-6">
        Loading...
      </div>
    );
  }

 return (
  <div className="min-h-screen bg-sky-50 py-10 px-4">
    <div className="max-w-5xl mx-auto space-y-6">

      {/* Header */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
        <h1 className="text-3xl font-bold text-slate-900">
          {prompt.name}
        </h1>

        <p className="mt-2 text-slate-500">
          Execute Prompt
        </p>
      </div>

      {/* Variables */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Variables
          </h2>

          <span className="text-xs bg-sky-100 text-sky-700 px-3 py-1 rounded-full">
            {prompt.variables?.length || 0} Fields
          </span>
        </div>

        <div className="space-y-5">
          {(prompt.variables || []).map(
            (variable: string) => (
              <div
                key={variable}
                className="space-y-2"
              >
                <label className="text-sm font-medium text-slate-700">
                  {variable}
                </label>

                <input
                  value={
                    values[variable] || ""
                  }
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      [variable]:
                        e.target.value,
                    }))
                  }
                  placeholder={`Enter ${variable}`}
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-slate-300
                    bg-white
                    px-4
                    py-3
                    text-slate-800
                    outline-none
                    transition-all
                    duration-200
                    focus:border-sky-500
                    focus:ring-4
                    focus:ring-sky-100
                   
                  "
                />
              </div>
            )
          )}
        </div>

       
      </div>
      <div className="border-t border-slate-200 mt-8 pt-6">
  <button
    onClick={executePrompt}
    disabled={loading}
    className="w-full rounded-2xl bg-slate-900 px-6 py-2.5 font-medium text-white transition-all duration-200 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
  >
    {loading ? "Generating..." : "Generate"}
  </button>
</div>

      {/* Response */}
      {response && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 px-8 py-5">
            <h2 className="font-semibold text-slate-900">
              AI Response
            </h2>
          </div>

          <div className="p-8">
<div className="overflow-hidden">
  <pre
    className="
      whitespace-pre-wrap
      break-all
      text-sm
      leading-7
      text-slate-700
    "
  >
    {response
    .replace(/\*\*(.*?)\*\*/g, "$1")   // **bold** → bold
    .replace(/\*(.*?)\*/g, "$1")        // *italic* → text
    .replace(/^\s*\*\s/gm, "• ")        // * item → • item
    .replace(/^\s*\+\s/gm, "  - ")      // + item → - item
    .replace(/#{1,6} /g, "")            // ## heading → heading
  }
  </pre>
</div>
          </div>
        </div>
      )}
    </div>
  </div>
);
}