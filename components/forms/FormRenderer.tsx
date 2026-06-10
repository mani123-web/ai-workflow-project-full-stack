"use client";
import { useState } from "react";
interface Props {
  formId?: string;
  fields: any[];
}

export default function FormRenderer({ formId, fields }: Props) {
  const [values, setValues] = useState<Record<string, any>>({});
  //uploading file state
  const [uploading, setUploading] = useState(false);
  const updateValue = (key: string, value: any) => {
    setValues((prev) => ({
      ...prev,
      [key]: value,
    }));
  };
  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    // 🔴 1. Check: at least one field filled
    const hasAnyValue = Object.values(values).some((val: any) => {
      if (Array.isArray(val)) return val.length > 0;
      return val !== undefined && val !== null && val !== "";
    });

    if (!hasAnyValue) {
      alert("Please fill at least one field before submitting");
      return;
    }

    // 🔴 2. Required (*) validation only
    for (const field of fields) {
      if (!field.required) continue;

      const value = values[field.label];

      if (field.type === "checkbox") {
        if (!value || value.length === 0) {
          alert(`${field.label} is required`);
          return;
        }
      } else {
        if (value === undefined || value === null || value === "") {
          alert(`${field.label} is required`);
          return;
        }
      }
    }

    // 🔴 3. Submit API
    try {
      const res = await fetch(`/api/forms/${formId}/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          responses: values,
        }),
      });

      const result = await res.json().catch(() => null);

      if (res.ok && result?.success) {
        alert("Form Submitted Successfully");
        return;
      }

      alert("Submit Failed");
    } catch (error) {
      console.error(error);
      alert("Submit Failed");
    }
  };
  //upload file
  const uploadFile = async (file: File) => {
    try {
      setUploading(true);

      const formData = new FormData();

      formData.append("file", file);

      const res = await fetch("/api/files", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (!result.success) {
        throw new Error(result.message);
      }

      return result.data.cloudinaryUrl;
    } finally {
      setUploading(false);
    }
  };
  return (
    <form
      className="bg-white rounded-xl border border-gray-200 p-6 space-y-5"
      onSubmit={submitForm}
    >
      {fields.map((field, index) => {
        switch (field.type) {
          case "text":
          case "email":
          case "number":
          case "date":
            return (
              <div key={index} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  required={field.required}
                  onChange={(e) => updateValue(field.label, e.target.value)}
                  className="w-full border rounded-lg p-2"
                />
              </div>
            );

          case "textarea":
            return (
              <div key={index} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </label>
                <textarea
                  onChange={(e) => updateValue(field.label, e.target.value)}
                  placeholder={field.placeholder}
                  rows={4}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-slate-400 transition resize-none"
                />
              </div>
            );

          case "file":
            return (
              <div key={index} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </label>
                <input
                  type="file"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];

                    if (!file) return;

                    const url = await uploadFile(file);

                    updateValue(field.label, url);
                  }}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm"
                />

                {uploading && (
                  <p className="text-sm text-gray-500">Uploading...</p>
                )}
              </div>
            );

          case "select":
            return (
              <div key={index} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </label>
                <select
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-slate-400 transition bg-white"
                  onChange={(e) => updateValue(field.label, e.target.value)}
                >
                  <option value="">Select an option</option>
                  {field.options?.map((option: string, idx: number) => (
                    <option key={idx}>{option}</option>
                  ))}
                </select>
              </div>
            );

          case "radio":
            return (
              <div key={index} className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </label>
                {field.options?.map((option: string, idx: number) => (
                  <label
                    key={idx}
                    className="flex items-center gap-2.5 text-sm text-gray-600 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name={field.label}
                      value={option}
                      onChange={(e) => updateValue(field.label, e.target.value)}
                      className="accent-slate-900"
                    />
                    {option}
                  </label>
                ))}
              </div>
            );

          case "checkbox":
            return (
              <div key={index} className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </label>
                {field.options?.map((option: string, idx: number) => (
                  <label
                    key={idx}
                    className="flex items-center gap-2.5 text-sm text-gray-600 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        const current = (values as any)[field.label] || [];

                        if (e.target.checked) {
                          updateValue(field.label, [...current, option]);
                        } else {
                          updateValue(
                            field.label,
                            current.filter((item: string) => item !== option),
                          );
                        }
                      }}
                    />
                    {option}
                  </label>
                ))}
              </div>
            );

          default:
            return null;
        }
      })}

      <button
        type="submit"
        className="w-full py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-700 transition"
      >
        Submit
      </button>
    </form>
  );
}
