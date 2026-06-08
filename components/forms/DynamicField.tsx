"use client";

import ValidationBuilder from "./ValidationBuilder";
interface Props {
  index: number;
  field: {
    type: string;
    label: string;
    placeholder: string;
    required: boolean;
    options?: string[];
  };
  onChange: (index: number, key: string, value: any) => void;
  onDelete: (index: number) => void;
}
export default function DynamicField({
  index,
  field,
  onChange,
  onDelete,
}: Props) {
  return (
    <div className="border rounded-xl p-4 bg-white space-y-3">
      <input
        type="text"
        value={field.label}
        placeholder="Field Label"
        onChange={(e) => onChange(index, "label", e.target.value)}
        className="w-full border rounded-lg p-2"
      />

      <select
        value={field.type}
        onChange={(e) => onChange(index, "type", e.target.value)}
        className="w-full border rounded-lg p-2"
      >
        <option value="text">Text</option>

        <option value="number">Number</option>

        <option value="email">Email</option>

        <option value="date">Date</option>

        <option value="select">Select</option>

        <option value="checkbox">Checkbox</option>

        <option value="radio">Radio</option>

        <option value="textarea">Textarea</option>

        <option value="file">File Upload</option>
      </select>

      <input
        type="text"
        value={field.placeholder}
        placeholder="Placeholder"
        onChange={(e) => onChange(index, "placeholder", e.target.value)}
        className="w-full border rounded-lg p-2"
      />

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={field.required}
          onChange={(e) => onChange(index, "required", e.target.checked)}
        />
        Required
      </label>
      <ValidationBuilder
  field={field}
  index={index}
  onChange={onChange}
/>
      {(
  field.type === "select" ||
  field.type === "radio" ||
  field.type === "checkbox"
) && (
  <input
    type="text"
    placeholder="Options (comma separated)"
    value={
      field.options?.join(", ") ||
      ""
    }
    onChange={(e) =>
      onChange(
        index,
        "options",
        e.target.value
          .split(",")
          .map((v) =>
            v.trim()
          )
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}

      <button
        onClick={() => onDelete(index)}
        className="px-3 py-2 bg-red-500 text-white rounded-lg"
      >
        Remove Field
      </button>
    </div>
  );
}
