"use client";

interface Props {
  field: any;
  disabled?: boolean;
  onChange?: (key: string, value: any) => void;
}

export default function FieldProperties({
  field,
  disabled = false,
  onChange,
}: Props) {
  return (
    <div className="space-y-3">
      {/* LABEL */}
      <input
        type="text"
        value={field.label}
        placeholder="Label"
        disabled={disabled}
        onChange={(e) => onChange?.("label", e.target.value)}
        className="w-full border rounded-lg p-2"
      />

      {/* PLACEHOLDER */}
      <input
        type="text"
        value={field.placeholder}
        placeholder="Placeholder"
        disabled={disabled}
        onChange={(e) => onChange?.("placeholder", e.target.value)}
        className="w-full border rounded-lg p-2"
      />

      {/* REQUIRED */}
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={field.required}
          disabled={disabled}
          onChange={(e) => onChange?.("required", e.target.checked)}
        />
        Required
      </label>

      {/* OPTIONS */}
      {(field.type === "select" ||
        field.type === "radio" ||
        field.type === "checkbox") && (
        <input
          type="text"
          value={field.options?.join(", ") || ""}
          placeholder="option1, option2"
          disabled={disabled}
          onChange={(e) =>
            onChange?.(
              "options",
              e.target.value.split(",").map((v) => v.trim())
            )
          }
          className="w-full border rounded-lg p-2"
        />
      )}

      {/* VALIDATION */}
      <div className="flex gap-2">
        <input
          type="number"
          value={field.validation.minLength}
          disabled={disabled}
          placeholder="Min"
          onChange={(e) =>
            onChange?.("validation.minLength", Number(e.target.value))
          }
          className="w-full border rounded-lg p-2"
        />

        <input
          type="number"
          value={field.validation.maxLength}
          disabled={disabled}
          placeholder="Max"
          onChange={(e) =>
            onChange?.("validation.maxLength", Number(e.target.value))
          }
          className="w-full border rounded-lg p-2"
        />
      </div>
    </div>
  );
}