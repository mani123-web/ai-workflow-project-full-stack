"use client";
import { useRouter } from "next/navigation";
import PromptTester from "./PromptTester";
import { useState, useEffect } from "react";
interface Props {
  promptId?: string;
  onSaved?: () => void;
}
export default function PromptBuilder({ promptId, onSaved }: Props) {
  const router = useRouter();
  const [variables, setVariables] = useState<string[]>([]);
  const [name, setName] = useState("");

  const [content, setContent] = useState("");

  const savePrompt = async () => {
    try {
      const url = promptId ? `/api/prompts/${promptId}` : "/api/prompts";

      const method = promptId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          content,
        }),
      });

      const result = await res.json();

      if (result.success) {
        alert(promptId ? "Prompt Updated" : "Prompt Saved");

        setName("");
        setContent("");

        onSaved?.();
      }
      if (promptId) {
        router.push("/dashboard/prompts"); // update ke baad redirect
      }
    } catch {
      alert("Save Failed");
    }
  };
  //prompt edit /update function
  const loadPrompt = async (id: string) => {
    const res = await fetch(`/api/prompts/${id}`);

    const result = await res.json();

    if (result.success) {
      setName(result.data.name);

      setContent(result.data.content);
      setVariables(
  result.data.variables ||
    []
);
    }
  };

  //extract variable
  const extractVariables = (value: string) => {
    const matches = value.match(/{{(.*?)}}/g) || [];

    const extracted = matches.map((variable) =>
      variable.replace("{{", "").replace("}}", "").trim(),
    );

    setVariables(extracted);
  };
  useEffect(() => {
  if (promptId) {
    loadPrompt(promptId);
  }
}, [promptId]);
  return (
    <div className="bg-white p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl shadow-xl overflow-hidden">
          <div className="border-b border-slate-200 bg-linear-to-r from-slate-900 to-slate-700 px-8 py-6">
            <h1 className="text-3xl p-2 font-bold text-black">
              Prompt Builder
            </h1>
          </div>

          <div className="p-8 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Prompt Name
              </label>

              <input
                type="text"
                value={name}
                placeholder="e.g. Resume Generator"
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-all duration-200 focus:border-slate-900 focus:ring-4 focus:ring-slate-200"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Prompt Content
              </label>

              <textarea
                rows={12}
                value={content}
                placeholder={`Example:

Generate resume for:

Name:
{{name}}

Skills:
{{skills}}

Experience:
{{experience}}
`}
                onChange={(e) => {
                  setContent(e.target.value);

                  extractVariables(e.target.value);
                }}
                className="w-full rounded-xl border border-slate-300 p-4 font-mono text-sm outline-none transition-all duration-200 focus:border-slate-900 focus:ring-4 focus:ring-slate-200 resize-none"
              />

              <p className="text-xs text-slate-500 mt-2">
                Use variables like
                <span className="mx-1 rounded bg-slate-100 px-2 py-1 font-mono">
                  {"{{name}}"}
                </span>
                ,
                <span className="mx-1 rounded bg-slate-100 px-2 py-1 font-mono">
                  {"{{skills}}"}
                </span>
                etc.
              </p>
            </div>
<div className="border rounded-xl p-4 bg-slate-50">

  <h3 className="font-medium mb-3">
    Detected Variables
  </h3>

  <div className="flex flex-wrap gap-2">

    {variables.length === 0 ? (
      <span className="text-sm text-slate-400">
        No Variables
      </span>
    ) : (
      variables.map(
        (variable) => (
          <span
            key={variable}
            className="px-3 py-1 bg-slate-900 text-white rounded-full text-sm"
          >
            {variable}
          </span>
        )
      )
    )}

  </div>

</div>

<PromptTester
  content={content}
  variables={variables}
/>
            <div className="flex justify-end pt-2">
              <button
                onClick={savePrompt}
                className="rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-200 hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98]"
              >
                Save Prompt
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
