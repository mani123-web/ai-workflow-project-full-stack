"use client";

import { useEffect, useState, useCallback } from "react";
import { useExecution, Execution } from "@/hooks/useExecution";

function renderMarkdown(text: string) {
  const parseInline = (line: string, key: number) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
    return (
      <span key={key}>
        {parts.map((p, i) => {
          if (p.startsWith("**") && p.endsWith("**"))
            return <strong key={i}>{p.slice(2, -2)}</strong>;
          if (p.startsWith("*") && p.endsWith("*"))
            return <em key={i}>{p.slice(1, -1)}</em>;
          if (p.startsWith("`") && p.endsWith("`"))
            return (
              <code
                key={i}
                className="bg-gray-100 px-1 rounded text-xs font-mono"
              >
                {p.slice(1, -1)}
              </code>
            );
          return p;
        })}
      </span>
    );
  };

  const lines = text.split("\n");
  const result: React.ReactNode[] = [];
  let listItems: React.ReactNode[] = [];
  let listType: "ul" | "ol" | null = null;
  let uid = 0;

  const flushList = () => {
    if (listItems.length === 0) return;
    if (listType === "ol") {
      result.push(
        <ol
          key={`list-${uid++}`}
          className="list-decimal pl-5 space-y-0.5 my-1"
        >
          {listItems}
        </ol>,
      );
    } else {
      result.push(
        <ul key={`list-${uid++}`} className="list-disc pl-5 space-y-0.5 my-1">
          {listItems}
        </ul>,
      );
    }
    listItems = [];
    listType = null;
  };

  lines.forEach((line, i) => {
    if (/^[-*] (.+)/.test(line)) {
      listType = "ul";
      listItems.push(
        <li key={`li-${i}`} className="text-sm text-gray-700">
          {parseInline(line.replace(/^[-*] /, ""), i)}
        </li>,
      );
    } else if (/^\d+\. (.+)/.test(line)) {
      listType = "ol";
      listItems.push(
        <li key={`li-${i}`} className="text-sm text-gray-700">
          {parseInline(line.replace(/^\d+\. /, ""), i)}
        </li>,
      );
    } else {
      flushList();
      if (/^### (.+)/.test(line))
        result.push(
          <p
            key={`l-${i}`}
            className="font-semibold text-sm text-gray-800 mt-2"
          >
            {line.replace(/^### /, "")}
          </p>,
        );
      else if (/^## (.+)/.test(line))
        result.push(
          <p key={`l-${i}`} className="font-bold text-sm text-gray-900 mt-3">
            {line.replace(/^## /, "")}
          </p>,
        );
      else if (/^# (.+)/.test(line))
        result.push(
          <p key={`l-${i}`} className="font-bold text-base text-gray-900 mt-3">
            {line.replace(/^# /, "")}
          </p>,
        );
      else if (line.trim() === "") result.push(<br key={`l-${i}`} />);
      else
        result.push(
          <p key={`l-${i}`} className="text-sm text-gray-700 leading-relaxed">
            {parseInline(line, i)}
          </p>,
        );
    }
  });

  flushList();
  return result;
}

interface FormField {
  label: string;
  type: string;
  placeholder?: string;
  required?: boolean;
  options?: string[];
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  workflowId: string;
}

export default function ExecutionModal({ isOpen, onClose, workflowId }: Props) {
  const { execute, executing, execution, history, fetchHistory, error } =
    useExecution(workflowId);
  const [tab, setTab] = useState<"run" | "history">("run");
  const [formFields, setFormFields] = useState<FormField[]>([]);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [loadingForm, setLoadingForm] = useState(false);
  const [hasFormNode, setHasFormNode] = useState(false);
  const [hasFileUploadNode, setHasFileUploadNode] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    content: string;
  } | null>(null);
  const [fileUploading, setFileUploading] = useState(false);
  const [step, setStep] = useState<"form" | "result">("form");
  const [fileExtracting, setFileExtracting] = useState<Record<string, boolean>>(
    {},
  );
  const [fileNames, setFileNames] = useState<Record<string, string>>({});

  const handleFileChange = async (field: FormField, file: File) => {
    setFileExtracting((p) => ({ ...p, [field.label]: true }));
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/files/extract", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      setFormValues((v) => ({
        ...v,
        [field.label]: data.success ? data.text : `[File: ${file.name}]`,
      }));
      setFileNames((p) => ({ ...p, [field.label]: file.name }));
    } catch {
      setFormValues((v) => ({ ...v, [field.label]: `[File: ${file.name}]` }));
      setFileNames((p) => ({ ...p, [field.label]: file.name }));
    } finally {
      setFileExtracting((p) => ({ ...p, [field.label]: false }));
    }
  };

  const loadFormFields = useCallback(async () => {
    setLoadingForm(true);
    try {
      const wfRes = await fetch(`/api/workflows/${workflowId}`);
      const wfData = await wfRes.json();
      if (!wfData.success) return;
      const nodes: any[] = wfData.data.nodes || [];
      const formNode = nodes.find((n: any) => n.type === "formInput");
      if (!formNode?.data?.formId) {
        setHasFormNode(false);
        setFormFields([]);
      } else {
        setHasFormNode(true);
        const fRes = await fetch(`/api/forms/${formNode.data.formId}`);
        const fData = await fRes.json();
        if (fData.success && fData.data?.fields) {
          const fields: FormField[] = fData.data.fields;
          setFormFields(fields);
          setFormValues((prev) => {
            const init: Record<string, string> = {};
            fields.forEach((f) => {
              init[f.label] = prev[f.label] ?? "";
            });
            return init;
          });
        }
      }
      const fileUploadNode = nodes.find((n: any) => n.type === "fileUpload");
      setHasFileUploadNode(!!fileUploadNode);
    } finally {
      setLoadingForm(false);
    }
  }, [workflowId]);

  useEffect(() => {
    if (isOpen && tab === "run") {
      setStep("form");
      setFormFields([]);
      setFormValues({});
      setHasFormNode(false);
      setHasFileUploadNode(false);
      setUploadedFile(null);
      loadFormFields();
    }
  }, [isOpen, workflowId]);

  useEffect(() => {
    if (isOpen && tab === "history") fetchHistory();
  }, [isOpen, tab, fetchHistory]);

  if (!isOpen) return null;

  const handleRun = async () => {
    setStep("result");
    const vars: Record<string, any> = { ...formValues };
    if (uploadedFile) vars["uploadedFileContent"] = uploadedFile.content;
    await execute(vars);
  };

  const handleWorkflowFileChange = async (file: File) => {
    setFileUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/files/extract", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      setUploadedFile({
        name: file.name,
        content: data.success ? data.text : `[File: ${file.name}]`,
      });
    } catch {
      setUploadedFile({ name: file.name, content: `[File: ${file.name}]` });
    } finally {
      setFileUploading(false);
    }
  };

  const isExtracting = Object.values(fileExtracting).some(Boolean);

  const statusConfig: Record<
    string,
    { color: string; bg: string; border: string; dot: string }
  > = {
    running: {
      color: "text-amber-700",
      bg: "bg-amber-50",
      border: "border-amber-200",
      dot: "bg-amber-400 animate-pulse",
    },
    success: {
      color: "text-emerald-700",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      dot: "bg-emerald-500",
    },
    failed: {
      color: "text-red-700",
      bg: "bg-red-50",
      border: "border-red-200",
      dot: "bg-red-500",
    },
  };

  const inputCls =
    "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-300 transition";

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4">
      <div className="w-full sm:max-w-2xl bg-sky-50 sm:rounded-2xl shadow-2xl flex flex-col h-[95dvh] sm:max-h-[90vh]">
        {/* ── Header ── */}
        <div className="flex items-center justify-between px-5 py-4 m-2 h-16 border border-slate-200 border-xl shrink-0 bg-white rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center">
              <span className="text-white text-xs">▶</span>
            </div>
            <div>
              <h2 className="text-base font-semibold text-gray-900">
                Workflow Execution
              </h2>
              <p className="text-xs text-gray-400">
                Run and monitor your workflow
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition text-2xl"
          >
            ×
          </button>
        </div>

        {/* ── Tabs ── */}
        <div className="flex border rounded-xl border-gray-100 shrink-0 px-5">
          {(["run", "history"] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                setTab(t);
                setStep("form");
              }}
              className={`px-4 py-3 text-sm font-medium capitalize border-b-2 transition ${
                tab === t
                  ? "border-slate-900 text-slate-900"
                  : "border-transparent  text-gray-400 hover:text-gray-600"
              }`}
            >
              {t === "run" ? "▶ Run" : "🕐 History"}
            </button>
          ))}
        </div>

        {/* ── Content ── */}
        <div className="flex-1 overflow-y-auto">
          {/* RUN TAB */}
          {tab === "run" && (
            <>
              {/* STEP 1  Form Fill */}
              {step === "form" && (
                <div className="p-5 space-y-5">
                  {loadingForm ? (
                    <div className="flex items-center gap-3 py-8 justify-center">
                      <span className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                      <span className="text-sm text-gray-500">
                        Loading form fields...
                      </span>
                    </div>
                  ) : hasFormNode && formFields.length > 0 ? (
                    <>
                      {/* Step indicator */}
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">
                          1
                        </span>
                        <span className="font-medium text-gray-600">
                          Fill in the required fields
                        </span>
                        <span className="ml-auto text-gray-300">
                          {formFields.length} field
                          {formFields.length !== 1 ? "s" : ""}
                        </span>
                      </div>

                      <div className="space-y-4">
                        {formFields.map((field) => (
                          <div key={field.label} className="space-y-1.5">
                            <label className="flex items-center gap-1 text-xs font-semibold text-gray-600 uppercase tracking-wide">
                              {field.label}
                              {field.required && (
                                <span className="text-red-400">*</span>
                              )}
                            </label>

                            {field.type === "textarea" ? (
                              <textarea
                                rows={3}
                                placeholder={
                                  field.placeholder || `Enter ${field.label}...`
                                }
                                value={formValues[field.label] || ""}
                                onChange={(e) =>
                                  setFormValues((v) => ({
                                    ...v,
                                    [field.label]: e.target.value,
                                  }))
                                }
                                className={`${inputCls} resize-none`}
                              />
                            ) : field.type === "select" ? (
                              <select
                                value={formValues[field.label] || ""}
                                onChange={(e) =>
                                  setFormValues((v) => ({
                                    ...v,
                                    [field.label]: e.target.value,
                                  }))
                                }
                                className={inputCls}
                              >
                                <option value="">
                                  Select {field.label}...
                                </option>
                                {field.options?.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            ) : field.type === "checkbox" ? (
                              <div className="grid grid-cols-2 gap-2">
                                {field.options?.map((opt) => (
                                  <label
                                    key={opt}
                                    className="flex items-center gap-2 text-sm p-2 rounded-lg border border-gray-100 hover:bg-gray-50 cursor-pointer"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={(
                                        formValues[field.label] || ""
                                      ).includes(opt)}
                                      onChange={(e) => {
                                        const curr = formValues[field.label]
                                          ? formValues[field.label].split(",")
                                          : [];
                                        const upd = e.target.checked
                                          ? [...curr, opt]
                                          : curr.filter((v) => v !== opt);
                                        setFormValues((v) => ({
                                          ...v,
                                          [field.label]: upd.join(","),
                                        }));
                                      }}
                                      className="accent-slate-900"
                                    />
                                    {opt}
                                  </label>
                                ))}
                              </div>
                            ) : field.type === "radio" ? (
                              <div className="grid grid-cols-2 gap-2">
                                {field.options?.map((opt) => (
                                  <label
                                    key={opt}
                                    className="flex items-center gap-2 text-sm p-2 rounded-lg border border-gray-100 hover:bg-gray-50 cursor-pointer"
                                  >
                                    <input
                                      type="radio"
                                      name={field.label}
                                      value={opt}
                                      checked={formValues[field.label] === opt}
                                      onChange={() =>
                                        setFormValues((v) => ({
                                          ...v,
                                          [field.label]: opt,
                                        }))
                                      }
                                      className="accent-slate-900"
                                    />
                                    {opt}
                                  </label>
                                ))}
                              </div>
                            ) : field.type === "file" ? (
                              <div className="space-y-2">
                                <label
                                  className={`flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-xl cursor-pointer transition ${
                                    fileNames[field.label]
                                      ? "border-emerald-300 bg-emerald-50"
                                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                                  }`}
                                >
                                  <input
                                    type="file"
                                    accept=".pdf,.txt,.md,.csv"
                                    className="hidden"
                                    onChange={(e) => {
                                      const f = e.target.files?.[0];
                                      if (f) handleFileChange(field, f);
                                    }}
                                  />
                                  {fileExtracting[field.label] ? (
                                    <div className="flex flex-col items-center gap-1">
                                      <span className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                                      <span className="text-xs text-blue-600">
                                        Extracting content...
                                      </span>
                                    </div>
                                  ) : fileNames[field.label] ? (
                                    <div className="flex flex-col items-center gap-1">
                                      <span className="text-emerald-500 text-xl">
                                        âœ“
                                      </span>
                                      <span className="text-xs font-medium text-emerald-700">
                                        {fileNames[field.label]}
                                      </span>
                                      <span className="text-xs text-emerald-500">
                                        Content extracted Click to change
                                      </span>
                                    </div>
                                  ) : (
                                    <div className="flex flex-col items-center gap-1">
                                      <span className="text-2xl text-gray-300">
                                        📄
                                      </span>
                                      <span className="text-xs text-gray-500">
                                        Click to upload PDF
                                      </span>
                                    </div>
                                  )}
                                </label>
                              </div>
                            ) : (
                              <input
                                type={
                                  field.type === "number"
                                    ? "number"
                                    : field.type === "email"
                                      ? "email"
                                      : field.type === "date"
                                        ? "date"
                                        : "text"
                                }
                                placeholder={
                                  field.placeholder || `Enter ${field.label}...`
                                }
                                value={formValues[field.label] || ""}
                                onChange={(e) =>
                                  setFormValues((v) => ({
                                    ...v,
                                    [field.label]: e.target.value,
                                  }))
                                }
                                className={inputCls}
                              />
                            )}
                          </div>
                        ))}
                      </div>

                      {hasFileUploadNode && (
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                            Upload File
                          </label>
                          <label
                            className={`flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-xl cursor-pointer transition ${
                              uploadedFile
                                ? "border-emerald-300 bg-emerald-50"
                                : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                            }`}
                          >
                            <input
                              type="file"
                              accept=".pdf,.txt,.md,.csv"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) handleWorkflowFileChange(f);
                              }}
                            />
                            {fileUploading ? (
                              <div className="flex flex-col items-center gap-1">
                                <span className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                                <span className="text-xs text-blue-600">
                                  Extracting content...
                                </span>
                              </div>
                            ) : uploadedFile ? (
                              <div className="flex flex-col items-center gap-1">
                                <span className="text-emerald-500 text-xl">
                                  ✓
                                </span>
                                <span className="text-xs font-medium text-emerald-700">
                                  {uploadedFile.name}
                                </span>
                                <span className="text-xs text-emerald-500">
                                  Click to change
                                </span>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center gap-1">
                                <span className="text-2xl text-gray-300">
                                  📄
                                </span>
                                <span className="text-xs text-gray-500">
                                  Click to upload PDF
                                </span>
                              </div>
                            )}
                          </label>
                        </div>
                      )}

                      <button
                        onClick={handleRun}
                        disabled={
                          isExtracting ||
                          fileUploading ||
                          (hasFileUploadNode && !uploadedFile)
                        }
                        className="w-full py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold disabled:opacity-50 flex items-center justify-center gap-2 hover:bg-slate-800 transition"
                      >
                        {isExtracting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />{" "}
                            Extracting file...
                          </>
                        ) : (
                          <> ▶ Run Workflow</>
                        )}
                      </button>
                    </>
                  ) : !hasFormNode ? (
                    <div className="py-8 flex flex-col items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-3xl">
                        ▶
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-gray-700">
                          Ready to run
                        </p>
                        <p className="text-sm text-gray-400 mt-1">
                          This workflow has no form inputs
                        </p>
                      </div>

                      {hasFileUploadNode && (
                        <div className="w-full space-y-1.5">
                          <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                            Upload File
                          </label>
                          <label
                            className={`flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-xl cursor-pointer transition ${
                              uploadedFile
                                ? "border-emerald-300 bg-emerald-50"
                                : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                            }`}
                          >
                            <input
                              type="file"
                              accept=".pdf,.txt,.md,.csv"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) handleWorkflowFileChange(f);
                              }}
                            />
                            {fileUploading ? (
                              <div className="flex flex-col items-center gap-1">
                                <span className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                                <span className="text-xs text-blue-600">
                                  Extracting content...
                                </span>
                              </div>
                            ) : uploadedFile ? (
                              <div className="flex flex-col items-center gap-1">
                                <span className="text-emerald-500 text-xl">
                                  ✓
                                </span>
                                <span className="text-xs font-medium text-emerald-700">
                                  {uploadedFile.name}
                                </span>
                                <span className="text-xs text-emerald-500">
                                  Click to change
                                </span>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center gap-1">
                                <span className="text-2xl text-gray-300">
                                  📄
                                </span>
                                <span className="text-xs text-gray-500">
                                  Click to upload PDF
                                </span>
                              </div>
                            )}
                          </label>
                        </div>
                      )}

                      <button
                        onClick={handleRun}
                        disabled={
                          fileUploading || (hasFileUploadNode && !uploadedFile)
                        }
                        className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition disabled:opacity-50 whitespace-nowrap"
                      >
                        ▶ Run Workflow
                      </button>
                    </div>
                  ) : null}
                </div>
              )}

              {/* STEP 2  Result */}
              {step === "result" && (
                <div className="p-5 space-y-4">
                  {/* Status bar */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setStep("form")}
                      className="flex items-center gap-1 text-sm text-gray-700 hover:text-gray-800 transition"
                    >
                      ← Back
                    </button>

                    {executing && (
                      <div
                        className={`ml-auto flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${statusConfig.running.bg} ${statusConfig.running.color} ${statusConfig.running.border} border`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${statusConfig.running.dot}`}
                        />
                        Running...
                      </div>
                    )}

                    {execution && !executing && (
                      <div
                        className={`bg-slate-600 hover:bg-slate-900 hover:text-white ml-auto flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border ${statusConfig[execution.status]?.bg} ${statusConfig[execution.status]?.color} ${statusConfig[execution.status]?.border}`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${statusConfig[execution.status]?.dot}`}
                        />
                        {execution.status === "success"
                          ? "Completed"
                          : execution.status === "failed"
                            ? "Failed"
                            : "Running"}
                      </div>
                    )}
                  </div>

                  {/* Network error */}
                  {error && !execution && (
                    <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                      {error}
                    </div>
                  )}

                  {/* Execution logs */}
                  {execution?.logs && execution.logs.length > 0 && (
                    <div className="rounded-xl overflow-hidden border border-gray-800">
                      <div className="flex items-center justify-between bg-gray-900 px-4 py-2">
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                          Execution Logs
                        </span>
                        {executing && (
                          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        )}
                      </div>
                      <div className="bg-gray-900 p-4 font-mono text-xs space-y-1 max-h-48 overflow-y-auto">
                        {execution.logs.map((log, i) => (
                          <div key={i} className="flex gap-2">
                            <span className="text-gray-500 shrink-0 select-none">
                              ›
                            </span>
                            <span style={{ color: "#ffffff" }}>
                              {log.message}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {executing && !execution && (
                    <div className="rounded-xl overflow-hidden border border-gray-800">
                      <div className="flex items-center justify-between bg-gray-900 px-4 py-2">
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                          Execution Logs
                        </span>
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      </div>
                      <div className="bg-gray-900 p-4 font-mono text-xs text-gray-300 flex items-center gap-2">
                        <span className="w-3 h-3 border border-gray-500 border-t-transparent rounded-full animate-spin inline-block" />
                        Initializing...
                      </div>
                    </div>
                  )}

                  {/* Success outputs */}
                  {execution?.status === "success" &&
                    execution.result?.output && (
                      <div className="space-y-3">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                          Output
                        </p>

                        {execution.result.output.aiOutput && (
                          <div className="rounded-xl border border-slate-100 overflow-hidden ">
                            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 border-b border-blue-100">
                              <span className="text-blue-500">🤖</span>
                              <span className="text-xs font-semibold text-blue-700">
                                AI Response
                              </span>
                            </div>
                            <div className="p-4 bg-sky-50 space-y-1">
                              <div className="pb-1">
                                {renderMarkdown(
                                  execution.result.output.aiOutput,
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        {execution.result.output.pdfUrl && (
                          <a
                            href={execution.result.output.pdfUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-3 rounded-xl border border-orange-100 bg-orange-50 px-4 py-3 hover:bg-orange-100 transition group"
                          >
                            <span className="text-xl">📄</span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-orange-700">
                                PDF Generated
                              </p>
                              <p className="text-xs text-orange-500 truncate">
                                {execution.result.output.pdfUrl}
                              </p>
                            </div>
                            <span className="text-orange-400 group-hover:translate-x-0.5 transition-transform">
                              ↗
                            </span>
                          </a>
                        )}

                        {execution.result.output.emailSent && (
                          <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3">
                            <span className="text-xl">✅</span>
                            <div>
                              <p className="text-sm font-medium text-emerald-700">
                                Email Sent Successfully
                              </p>
                            </div>
                          </div>
                        )}

                        {execution.result.output.__finalMessage && (
                          <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
                            <span className="text-xl">✔</span>
                            <p className="text-sm text-gray-600">
                              {execution.result.output.__finalMessage}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                  {/* Failed */}
                  {execution?.status === "failed" && (
                    <div className="rounded-xl border border-red-100 overflow-hidden">
                      <div className="flex items-center gap-2 bg-red-50 px-4 py-2 border-b border-red-100">
                        <span className="text-red-500">✕</span>
                        <span className="text-xs font-semibold text-red-600">
                          Execution Failed
                        </span>
                      </div>
                      <div className="p-4 bg-white">
                        <p className="text-sm text-red-600 font-mono">
                          {execution.error}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* HISTORY TAB */}
          {tab === "history" && (
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <p className=" text-gray-700 ">
                  {history.length} execution{history.length !== 1 ? "s" : ""}
                </p>
                <button
                  onClick={fetchHistory}
                  className=" text-slate-800 hover:text-black font-medium border border-gray-400 px-3 py-1 rounded-lg hover:bg-gray-200 transition"
                >
                  ↻ Refresh
                </button>
              </div>

              {history.length === 0 ? (
                <div className="py-12 flex flex-col items-center gap-3">
                  <span className="text-4xl">🕐</span>
                  <p className="text-sm text-gray-400">No executions yet</p>
                </div>
              ) : (
                history.map((exec) => (
                  <ExecutionHistoryCard key={exec._id} exec={exec} />
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ExecutionHistoryCard({ exec }: { exec: Execution }) {
  const [open, setOpen] = useState(false);

  const statusConfig: Record<
    string,
    { color: string; bg: string; border: string; dot: string; label: string }
  > = {
    running: {
      color: "text-amber-700",
      bg: "bg-amber-100",
      border: "border-amber-300",
      dot: "bg-amber-400",
      label: "Running",
    },
    success: {
      color: "text-emerald-800",
      bg: "bg-emerald-100",
      border: "border-emerald-400",
      dot: "bg-emerald-500",
      label: "Success",
    },
    failed: {
      color: "text-red-700",
      bg: "bg-red-100",
      border: "border-red-300",
      dot: "bg-red-500",
      label: "Failed",
    },
  };
  const s = statusConfig[exec.status] || statusConfig.running;

  const duration = exec.completedAt
    ? `${((new Date(exec.completedAt).getTime() - new Date(exec.startedAt).getTime()) / 1000).toFixed(1)}s`
    : null;

  return (
    <div className="rounded-xl   border  overflow-hidden  transition  ">
      <button
        onClick={() => setOpen((o) => !o)}
        className=" border-slate-300 w-full flex items-center gap-3 px-4 py-3 bg-gray-100 hover:bg-gray-200 transition text-left"
      >
        <span className={`w-2 h-2 rounded-full shrink-0 ${s.dot}`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-semibold px-3 py-0.5 rounded-xl border shrink-0 ${s.bg} ${s.color} ${s.border}`}
            >
              {s.label}
            </span>
            {duration && (
              <span className="text-xs text-gray-400">{duration}</span>
            )}
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            {new Date(exec.startedAt).toLocaleString()}
          </p>
        </div>
        <span className="text-gray-300 text-sm">{open ? "▾" : "▸"}</span>
      </button>

      {open && (
        <div className="border-t border-gray-100 bg-sky-50 space-y-3 p-4">
          {exec.logs?.length > 0 && (
            <div className="rounded-lg overflow-hidden border border-gray-800">
              <div className="bg-gray-900 px-3 py-1.5">
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                  Logs
                </span>
              </div>
              <div className="bg-gray-900 p-3 font-mono text-xs space-y-1 max-h-36 overflow-y-auto">
                {exec.logs.map((log, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-gray-500 shrink-0">›</span>
                    <span style={{ color: "#ffffff" }}>{log.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {exec.result?.output?.aiOutput && (
            <div className="rounded-lg bg-sky-50 border border-blue-100 p-3">
              <p className="text-xs font-semibold text-blue-600 mb-1">
                AI Response
              </p>
              <div className="text-xs bg-sky-50 text-gray-600 space-y-1 line-clamp-6">
                {renderMarkdown(exec.result.output.aiOutput)}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {exec.result?.output?.pdfUrl && (
              <a
                href={exec.result.output.pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-xs text-orange-600 bg-orange-50 border border-orange-100 px-3 py-1.5 rounded-lg hover:bg-orange-100 transition"
              >
                📄 Download PDF
              </a>
            )}
            {exec.result?.output?.emailSent && (
              <span className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg">
                ✅ Email sent successfully
              </span>
            )}
          </div>

          {exec.error && (
            <p className="text-xs text-red-600 font-mono bg-red-50 border border-red-100 rounded-lg p-3">
              {exec.error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
