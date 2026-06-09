"use client";

import { useState ,useEffect} from "react";
import DynamicField from "./DynamicField";
import FormPreview from "./FormPreview";
import FieldProperties from "./DynamicField";
interface Props {
  formId?: string;
}
export default function FormBuilder({
  formId,
}: Props) {
  const [selectedField, setSelectedField] =
  useState<number | null>(null);
  const [showPalette, setShowPalette] = useState(false);
  const [formName, setFormName] = useState("");

  const [description, setDescription] = useState("");
  const [fields, setFields] = useState<{
  type: string;
  label: string;
  placeholder: string;
  required: boolean;
  options: string[];
  validation: {
    minLength: number;
    maxLength: number;
  };
}[]>([]);
  //for preview
  const [showPreview, setShowPreview] = useState(false);
const emptyField = (type: string) => ({
  type,
  label: "",
  placeholder: "",
  required: false,
  options: [],
  validation: {
    minLength: 0,
    maxLength: 0,
  },
});
useEffect(() => {
  if (selectedField !== null && !fields[selectedField]) {
    setSelectedField(null);
  }
}, [fields, selectedField]);
  const addField = () => {
    setFields((prev) => [
      ...prev,
      {
        type: "text",
        label: "",
        placeholder: "",
        required: false,
        options: [],
        validation: {
          minLength: 0,
          maxLength: 0,
        },
      },
    ]);
  };

  const deleteField = (index: number) => {
    setFields((prev) => prev.filter((_, i) => i !== index));
  };
const updateField = (index: number, key: string, value: any) => {
  setFields((prev) =>
    prev.map((field, i) => {
      if (i !== index) return field;

      // SPECIAL HANDLING FOR VALIDATION
      if (key.startsWith("validation.")) {
        const validationKey = key.split(".")[1];

        return {
          ...field,
          validation: {
            ...field.validation,
            [validationKey]: value,
          },
        };
      }

      return {
        ...field,
        [key]: value,
      };
    })
  );
};

  //save form 
const saveForm =
async () => {
    if (!formName.trim()) {
    alert("Form name required");
    return;
  }
  if (fields.length === 0) {
    alert("Add at least one field");
    return;
  }

  try {

    const payload = {
      name: formName,
      description,
      fields,
    };

    const url =
      formId
        ? `/api/forms/${formId}`
        : "/api/forms";

    const method =
      formId
        ? "PUT"
        : "POST";

    const res =
      await fetch(
        url,
        {
          method,

          headers: {
            "Content-Type":
              "application/json",
          },

          body:
            JSON.stringify(
              payload
            ),
        }
      );

    const result =
      await res.json();

    if (
      result.success
    ) {

      alert(
        formId
          ? "Form Updated"
          : "Form Saved"
      );
    }

  } catch {
    alert(
      "Save Failed"
    );
  }
};
//load form 
const loadForm =
async (
  formId: string
) => {
  try {

    const res =
      await fetch(
        `/api/forms/${formId}`
      );

    const result =
      await res.json();

    if (
      result.success
    ) {

      setFormName(
        result.data.name
      );

      setDescription(
        result.data.description
      );

      setFields(
        result.data.fields
      );
    }

  } catch (
    error
  ) {
    console.error(
      error
    );
  }
};
useEffect(() => {

  if (formId) {
    loadForm(
      formId
    );
  }

}, [formId]);
return (
  <div className="flex flex-col h-screen bg-gray-50">

    {/* Top Bar */}
    <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between gap-2">

      <button
        onClick={() => setShowPalette(!showPalette)}
        className="md:hidden px-3 py-2 text-sm border border-gray-300 rounded-lg text-gray-700"
      >
        ☰ Fields
      </button>

      <div className="flex-1" />

      <div className="flex gap-2 shrink-0">
        <button
          onClick={() => setShowPreview(!showPreview)}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition text-gray-700"
        >
          {showPreview ? "← Edit" : "Preview"}
        </button>
        <button
          onClick={saveForm}
          disabled={!formName.trim() || fields.length === 0}
          className="px-3 py-2 text-sm bg-slate-900 text-white rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-700 transition"
        >
          Save
        </button>
      </div>
    </div>

    {/* Main Layout */}
    <div className="flex flex-1 overflow-hidden">

      {/* Desktop Left Panel */}
      <div className="hidden md:flex flex-col w-48 shrink-0 bg-white border-r border-gray-200 overflow-y-auto">
        <p className="px-3 py-3 text-xs font-medium text-gray-400 uppercase tracking-widest border-b border-gray-100">
          Field Types
        </p>
        {[
          { type: "text", label: "Text", icon: "🔤" },
          { type: "number", label: "Number", icon: "🔢" },
          { type: "email", label: "Email", icon: "✉️" },
          { type: "date", label: "Date", icon: "📅" },
          { type: "select", label: "Select", icon: "▾" },
          { type: "checkbox", label: "Checkbox", icon: "☑️" },
          { type: "radio", label: "Radio", icon: "🔘" },
          { type: "textarea", label: "Textarea", icon: "📝" },
          { type: "file", label: "File Upload", icon: "📎" },
        ].map((item) => (
          <button
            key={item.type}
          onClick={() => {
  const newIndex = fields.length;

  setFields((prev) => [...prev, emptyField(item.type)]);

  setSelectedField(newIndex);
}
}
            className="flex items-center gap-2 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100 text-left w-full transition-colors"
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
      

      {/* Canvas */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        {showPreview ? (
          <div className="max-w-xl mx-auto bg-white rounded-xl border border-gray-200 p-6">
            <FormPreview fields={fields} />
          </div>
        ) : (
          <div className="max-w-xl mx-auto flex flex-col gap-3">

            {/* Form Title + Description — canvas mein */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-2">
              <input
                type="text"
                placeholder="Form title..."
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                className="border-none outline-none text-lg font-semibold bg-transparent text-gray-800 placeholder:text-gray-300 w-full"
              />
              <hr></hr>
              <input
                type="text"
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border-none outline-none text-sm bg-transparent text-gray-400 placeholder:text-gray-300 w-full"
              />
            </div>

            {fields.length === 0 && (
              <div className="text-center py-20 text-gray-400 text-sm border-2 border-dashed border-gray-200 rounded-xl">
                <p className="text-3xl mb-3">☰</p>
                <p className="hidden md:block">Click a field type on the left to add it</p>
                <p className="md:hidden">Tap "Fields" button to add fields</p>
              </div>
            )}

            {fields.map((field, index) => (
              <div key={index} className="flex gap-2 items-start">
                <div className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-medium flex items-center justify-center shrink-0 mt-3">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-400 mb-1 uppercase">
    {field.type} Field
  </p>
      <FieldProperties 
  field={field}
  disabled={true}
/>
                </div>
              </div>
            ))}

          </div>
        )}
      </div>

{selectedField !== null && fields[selectedField] && (
  <div className="hidden md:block w-80 bg-white border-l border-gray-200 overflow-y-auto p-4">
    
    <p className="text-xs text-gray-400 mb-2 uppercase">
      {fields[selectedField].type} Field
    </p>

    <FieldProperties
      field={fields[selectedField]}
      onChange={(key, value) =>
        updateField(selectedField, key, value)
      }
    />

  </div>
)}
    </div>

    {/* Mobile Field Types Drawer */}
    {showPalette && (
      <div className="fixed inset-0 z-50 md:hidden">
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setShowPalette(false)}
        />
        <div className="absolute left-0 top-0 h-full w-64 bg-white shadow-xl overflow-auto">
          <div className="flex justify-between items-center p-3 border-b">
            <h2 className="font-semibold text-sm">Field Types</h2>
            <button onClick={() => setShowPalette(false)}>✕</button>
          </div>
          {[
            { type: "text", label: "Text", icon: "🔤" },
            { type: "number", label: "Number", icon: "🔢" },
            { type: "email", label: "Email", icon: "✉️" },
            { type: "date", label: "Date", icon: "📅" },
            { type: "select", label: "Select", icon: "▾" },
            { type: "checkbox", label: "Checkbox", icon: "☑️" },
            { type: "radio", label: "Radio", icon: "🔘" },
            { type: "textarea", label: "Textarea", icon: "📝" },
            { type: "file", label: "File Upload", icon: "📎" },
          ].map((item) => (
            <button
              key={item.type}
            onClick={() => {
  const newIndex = fields.length;

  setFields((prev) => [...prev, emptyField(item.type)]);

  setSelectedField(newIndex);
  setShowPalette(false);
}}
              className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100 w-full text-left"
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    )}

  </div>
  
);
}
