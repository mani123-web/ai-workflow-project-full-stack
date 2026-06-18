"use client";

import { useState, useEffect } from "react";
import FormPreview from "./FormPreview";
import FieldProperties from "./DynamicField";
import { useRouter } from "next/navigation";


interface Props {
  formId?: string;
}

export default function FormBuilder({ formId }: Props) {
  const router = useRouter();

  const [selectedField, setSelectedField] = useState<number | null>(null);
  const [showPalette, setShowPalette] = useState(false);
  const [formName, setFormName] = useState("");
  const [description, setDescription] = useState("");
  const [fields, setFields] = useState<{
    type: string;
    label: string;
    placeholder: string;
    required: boolean;
    options: string[];
    validation: { minLength: number; maxLength: number };
  }[]>([]);
  const [showPreview, setShowPreview] = useState(false);

  const emptyField = (type: string) => ({
    type,
    label: "",
    placeholder: "",
    required: false,
    options: [],
    validation: { minLength: 0, maxLength: 0 },
  });

  useEffect(() => {
    if (selectedField !== null && !fields[selectedField]) setSelectedField(null);
  }, [fields, selectedField]);

  const deleteField = (index: number) => {
    setFields((prev) => prev.filter((_, i) => i !== index));
  };

  const updateField = (index: number, key: string, value: any) => {
    setFields((prev) =>
      prev.map((field, i) => {
        if (i !== index) return field;
        if (key.startsWith("validation.")) {
          const vKey = key.split(".")[1];
          return { ...field, validation: { ...field.validation, [vKey]: value } };
        }
        return { ...field, [key]: value };
      })
    );
  };

  const saveForm = async () => {
    if (!formName.trim()) { alert("Form name required"); return; }
    if (fields.length === 0) { alert("Add at least one field"); return; }
    try {
      const payload = { name: formName, description, fields };
      const url = formId ? `/api/forms/${formId}` : "/api/forms";
      const method = formId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.success) {
        alert(formId ? "Form Updated" : "Form Saved");
        // Clear form after successful save (only for new forms)
        if (!formId) {
          resetForm();
        } else {
          router.push("/dashboard/forms");
        }
      } else {
        alert(`Error: ${result.message || 'Failed to save form'}`);
      }
    } catch (error) {
      console.error('Save error:', error);
      alert("Save Failed");
    }
  };

  const resetForm = () => {
    setFormName("");
    setDescription("");
    setFields([]);
    setSelectedField(null);
  };

  const loadForm = async (id: string) => {
    try {
      const res = await fetch(`/api/forms/${id}`);
      const result = await res.json();
      if (result.success) {
        setFormName(result.data.name);
        setDescription(result.data.description);
        setFields(result.data.fields);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (formId) loadForm(formId);
  }, [formId]);

  const fieldTypes = [
    { type: "text",     label: "Text",        icon: "Tt" },
    { type: "number",   label: "Number",      icon: "##" },
    { type: "email",    label: "Email",       icon: "@"  },
    { type: "date",     label: "Date",        icon: "▦"  },
    { type: "select",   label: "Select",      icon: "≡"  },
    { type: "checkbox", label: "Checkbox",    icon: "☑"  },
    { type: "radio",    label: "Radio",       icon: "◉"  },
    { type: "textarea", label: "Textarea",    icon: "¶"  },
    { type: "file",     label: "File Upload", icon: "↑"  },
  ];

  const RightPanel = () => (
    <>
      {selectedField !== null && fields[selectedField] && (
        <div className="bg-white border-gray-200 overflow-y-auto flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 sticky top-0 bg-white z-10 flex-shrink-0">
            <div>
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
                {fields[selectedField].type} Field
              </p>
              <p className="text-xs font-medium text-gray-700 mt-0.5">Property</p>
            </div>
            <button
              onClick={() => setSelectedField(null)}
              className="w-9 h-9 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center transition-colors text-base leading-none"
            >
              ×
            </button>
          </div>
          <div className="p-4">
            <FieldProperties
              field={fields[selectedField]}
              onChange={(key, value) => updateField(selectedField, key, value)}
            />
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="flex flex-col h-screen min-h-0 overflow-hidden bg-[#F4F5F7]">
    {/* ── Top Bar ── */}
<header className="flex-shrink-0 bg-white border-b border-gray-200 px-6 h-14 flex items-center gap-4 z-20">

  {/* Mobile palette toggle */}
  <button
    onClick={() => setShowPalette(true)}
    className="md:hidden inline-flex items-center gap-2 h-9 px-4 text-sm font-medium border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
  >
    ☰ Fields
  </button>

  {/* Form Builder title */}
  <h1 className="text-lg font-semibold text-gray-800">
    Form Builder
  </h1>

  <div className="flex-1" />

  <div className="flex items-center gap-3 shrink-0">
    <button
      onClick={() => setShowPreview(!showPreview)}
      className="inline-flex items-center gap-2 h-9 px-5 text-sm font-medium border border-gray-300 rounded-lg text-white bg-gray-700 hover:bg-gray-900 transition-colors"
    >
      {showPreview ? "← Edit" : "▶ Preview"}
    </button>
 <button
  onClick={saveForm}
  disabled={!formName.trim() || fields.length === 0}
  className={`inline-flex items-center gap-2 h-9 px-5 text-sm font-medium border rounded-lg transition-colors
    ${
      !formName.trim() || fields.length === 0
        ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
        : "text-white border-gray-300 bg-gray-700 hover:bg-gray-800"
    }`}
>
  Save
</button>
  </div>
</header>

      {/* ── Body ── */}
      <div className="flex flex-1 min-h-0 overflow-hidden">

{/* ── Left Panel — desktop only ── */}
<div className="hidden md:flex flex-col w-48 shrink-0 bg-white border-r border-gray-200 overflow-y-auto">
  <p className="px-3 py-3 text-xs font-medium text-gray-400 uppercase tracking-widest border-b border-gray-100">
    Field Types
  </p>
  {[
    { type: "text",     label: "Text",        icon: "🔤" },
    { type: "number",   label: "Number",      icon: "🔢" },
    { type: "email",    label: "Email",       icon: "✉️" },
    { type: "date",     label: "Date",        icon: "📅" },
    { type: "select",   label: "Select",      icon: "▾"  },
    { type: "checkbox", label: "Checkbox",    icon: "☑️" },
    { type: "radio",    label: "Radio",       icon: "🔘" },
    { type: "textarea", label: "Textarea",    icon: "📝" },
    { type: "file",     label: "File Upload", icon: "📎" },
  ].map((item) => (
    <button
      key={item.type}
      onClick={() => {
        const newIndex = fields.length;
        setFields((prev) => [...prev, emptyField(item.type)]);
        setSelectedField(newIndex);
      }}
      className="flex items-center gap-2 px-3 m-3 py-2.5 text-sm text-gray-700 hover:bg-gray-200 border-b border-gray-100 text-left w-full transition-colors"
    >
      <span>{item.icon}</span>
      {item.label}
    </button>
  ))}
</div>

        {/* ── DESKTOP: Canvas + Right Panel side by side ── */}
        <div className="hidden md:flex flex-1 min-w-0 min-h-0 overflow-hidden">

          {/* Canvas */}
          <main className="flex-1 min-w-0 overflow-y-auto p-6">
            {showPreview ? (
              <div className="max-w-2xl mx-auto bg-white rounded-xl border border-gray-200 p-8">
                <FormPreview fields={fields} />
              </div>
            ) : (
              <div className="max-w-2xl mx-auto flex flex-col gap-3">
                <div className="bg-white rounded-xl border border-gray-200 px-5 py-4">
                  <input
                    type="text"
                    placeholder="Form title..."
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full text-xl font-semibold text-gray-800 bg-transparent border-none outline-none placeholder:text-gray-300"
                  />
                  <hr className="my-3 border-gray-100" />
                  <input
                    type="text"
                    placeholder="Add a description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full text-sm text-gray-500 bg-transparent border-none outline-none placeholder:text-gray-300"
                  />
                </div>

                {fields.length === 0 && (
                  <div className="flex flex-col items-center justify-center gap-2 py-16 border-2 border-dashed border-gray-200 rounded-xl text-gray-300">
                    <span className="text-4xl leading-none">+</span>
                    <p className="text-sm">Click a field type on the left to add it</p>
                  </div>
                )}

                {fields.map((field, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedField(selectedField === index ? null : index)}
                    className={`bg-white rounded-xl border transition-all cursor-pointer ${
                      selectedField === index
                        ? "border-blue-400 ring-2 ring-blue-100"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-between px-4 pt-3 pb-1">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-gray-800 text-white text-[10px] font-semibold flex items-center justify-center shrink-0 leading-none">
                          {index + 1}
                        </span>
                        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                          {field.type} Field
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        {field.label && (
                          <span className="text-[10px] text-gray-400 mr-1 max-w-[120px] truncate">
                            {field.label}
                          </span>
                        )}
                        <button
                          onClick={(e) => { e.stopPropagation(); deleteField(index); }}
                          className="w-9 h-9 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 flex items-center justify-center transition-colors text-base leading-none"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                   {/*  <div className="px-6 pb-4" onClick={(e) => e.stopPropagation()}>
                      <FieldProperties field={field} disabled={true} />
                    </div>
                    */}
                  </div>
                ))}
              </div>
            )}
          </main>

          {/* Right Panel — desktop only, right sidebar */}
          {selectedField !== null && fields[selectedField] && (
            <aside className="w-64 lg:w-72 flex-shrink-0 bg-white border-l border-gray-200 overflow-y-auto">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 sticky top-0 bg-white z-10">
                <div>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
                    {fields[selectedField].type} Field
                  </p>
                  <p className="text-[10px] font-medium text-gray-400 mt-0.5">Property</p>
                </div>
                <button
                  onClick={() => setSelectedField(null)}
                  className="w-9 h-9 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center transition-colors text-base leading-none"
                >
                  ×
                </button>
              </div>
              <div className="p-4">
                <FieldProperties
                  field={fields[selectedField]}
                  onChange={(key, value) => updateField(selectedField, key, value)}
                />
              </div>
            </aside>
          )}
        </div>

        {/* ── MOBILE: Canvas then Right Panel below (vertical scroll) ── */}
        <div className="flex md:hidden flex-col flex-1 min-w-0 overflow-y-auto">

          {/* Canvas */}
          <div className="p-4">
            {showPreview ? (
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <FormPreview fields={fields} />
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="bg-white rounded-xl border border-gray-200 px-5 py-4">
                  <input
                    type="text"
                    placeholder="Form title..."
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full text-xl font-semibold text-gray-800 bg-transparent border-none outline-none placeholder:text-gray-300"
                  />
                  <hr className="my-3 border-gray-100" />
                  <input
                    type="text"
                    placeholder="Add a description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full text-sm text-gray-500 bg-transparent border-none outline-none placeholder:text-gray-300"
                  />
                </div>

                {fields.length === 0 && (
                  <div className="flex flex-col items-center justify-center gap-2 py-16 border-2 border-dashed border-gray-200 rounded-xl text-gray-300">
                    <span className="text-4xl leading-none">+</span>
                    <p className="text-sm">Tap "Fields" above to add fields</p>
                  </div>
                )}

                {fields.map((field, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedField(selectedField === index ? null : index)}
                    className={`bg-white rounded-xl border transition-all cursor-pointer ${
                      selectedField === index
                        ? "border-blue-400 ring-2 ring-blue-100"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-between px-4 pt-3 pb-1">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-gray-800 text-white text-[10px] font-semibold flex items-center justify-center shrink-0 leading-none">
                          {index + 1}
                        </span>
                        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                          {field.type} Field
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        {field.label && (
                          <span className="text-[10px] text-gray-400 mr-1 max-w-[100px] truncate">
                            {field.label}
                          </span>
                        )}
                        <button
                          onClick={(e) => { e.stopPropagation(); deleteField(index); }}
                          className="w-9 h-9 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 flex items-center justify-center transition-colors text-base leading-none"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                    <div className="px-4 pb-4" onClick={(e) => e.stopPropagation()}>
                      <FieldProperties field={field} disabled={true} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Panel — mobile only, below canvas */}
          {selectedField !== null && fields[selectedField] && (
            <div className="bg-white border-t border-gray-200 mx-4 mb-4 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white">
                <div>
                  <p className="text-[10px] font-semibold text-gray-700 uppercase tracking-widest">
                    {fields[selectedField].type} Field
                  </p>
                  <p className="text-[10px] font-medium text-gray-700 mt-0.5">Property</p>
                </div>
                <button
                  onClick={() => setSelectedField(null)}
                  className="w-9 h-9 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center transition-colors text-base leading-none"
                >
                  ×
                </button>
              </div>
              <div className="p-4">
                <FieldProperties
                  field={fields[selectedField]}
                  onChange={(key, value) => updateField(selectedField, key, value)}
                />
              </div>
            </div>
          )}

        </div>

      </div>

      {/* ── Mobile Field Drawer ── */}
 {showPalette && (
  <div className="fixed inset-0 z-50 md:hidden">
    <div
      className="absolute inset-0 bg-black/40"
      onClick={() => setShowPalette(false)}
    />
    <div className="absolute left-0 top-0 h-full w-56 bg-white flex flex-col shadow-xl">
      <div className="flex items-center justify-between px-3 py-3 border-b border-gray-100 flex-shrink-0">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">
          Field Types
        </p>
        <button
          onClick={() => setShowPalette(false)}
          className="w-9 h-9 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center transition-colors text-base"
        >
          ×
        </button>
      </div>
      <div className="overflow-y-auto flex-1">
        {[
          { type: "text",     label: "Text",        icon: "🔤" },
          { type: "number",   label: "Number",      icon: "🔢" },
          { type: "email",    label: "Email",       icon: "✉️" },
          { type: "date",     label: "Date",        icon: "📅" },
          { type: "select",   label: "Select",      icon: "▾"  },
          { type: "checkbox", label: "Checkbox",    icon: "☑️" },
          { type: "radio",    label: "Radio",       icon: "🔘" },
          { type: "textarea", label: "Textarea",    icon: "📝" },
          { type: "file",     label: "File Upload", icon: "📎" },
        ].map((item) => (
          <button
            key={item.type}
            onClick={() => {
              const newIndex = fields.length;
              setFields((prev) => [...prev, emptyField(item.type)]);
              setSelectedField(newIndex);
              setShowPalette(false);
            }}
            className="flex items-center gap-2 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100 text-left w-full transition-colors"
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  </div>
)}

    </div>
  );
}