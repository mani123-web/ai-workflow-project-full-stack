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
    <div className="space-y-4">

      {/* Section header */}
      <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
        Property
      </p>

      {/* LABEL */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-gray-500">Label Name</label>
        <input
          type="text"
          value={field.label}
          placeholder="Enter label"
          disabled={disabled}
          onChange={(e) => onChange?.("label", e.target.value)}
          className="w-full h-9 px-3 text-sm text-gray-800 bg-white border border-gray-200 rounded-lg outline-none focus:border-gray-400 disabled:bg-gray-50 disabled:text-gray-400 transition-colors placeholder:text-gray-300"
        />
      </div>

      {/* PLACEHOLDER */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-gray-500">Placeholder Text</label>
        <input
          type="text"
          value={field.placeholder}
          placeholder="Enter placeholder"
          disabled={disabled}
          onChange={(e) => onChange?.("placeholder", e.target.value)}
          className="w-full h-9 px-3 text-sm text-gray-800 bg-white border border-gray-200 rounded-lg outline-none focus:border-gray-400 disabled:bg-gray-50 disabled:text-gray-400 transition-colors placeholder:text-gray-300"
        />
      </div>

      {/* OPTIONS */}
      {(field.type === "select" ||
        field.type === "radio" ||
        field.type === "checkbox") && (
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-500">Options</label>
          <input
            type="text"
            value={field.options?.join(", ") || ""}
            placeholder="Option 1, Option 2, Option 3"
            disabled={disabled}
            onChange={(e) =>
              onChange?.(
                "options",
                e.target.value.split(",").map((v) => v.trim())
              )
            }
            className="w-full h-9 px-3 text-sm text-gray-800 bg-white border border-gray-200 rounded-lg outline-none focus:border-gray-400 disabled:bg-gray-50 disabled:text-gray-400 transition-colors placeholder:text-gray-300"
          />
          <p className="text-[11px] text-gray-400">Separate options with commas</p>
        </div>
      )}

      {/* DIVIDER */}
      <hr className="border-gray-100" />

      {/* VALIDATION */}
      <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
        Validation
      </p>

      <div className="flex gap-2">
        <div className="flex flex-col gap-1.5 flex-1">
          <label className="text-xs font-medium text-gray-500">Min length</label>
          <input
            type="number"
            value={field.validation.minLength}
            disabled={disabled}
            placeholder="0"
            onChange={(e) =>
              onChange?.("validation.minLength", Number(e.target.value))
            }
            className="w-full h-9 px-3 text-sm text-gray-800 bg-white border border-gray-200 rounded-lg outline-none focus:border-gray-400 disabled:bg-gray-50 disabled:text-gray-400 transition-colors"
          />
        </div>
        <div className="flex flex-col gap-1.5 flex-1">
          <label className="text-xs font-medium text-gray-500">Max length</label>
          <input
            type="number"
            value={field.validation.maxLength}
            disabled={disabled}
            placeholder="∞"
            onChange={(e) =>
              onChange?.("validation.maxLength", Number(e.target.value))
            }
            className="w-full h-9 px-3 text-sm text-gray-800 bg-white border border-gray-200 rounded-lg outline-none focus:border-gray-400 disabled:bg-gray-50 disabled:text-gray-400 transition-colors"
          />
        </div>
      </div>

      {/* DIVIDER */}
      <hr className="border-gray-100" />

      {/* REQUIRED toggle */}
      <div className="flex items-center justify-between h-9">
        <span className="text-sm text-gray-700">Required Field</span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={field.required}
            disabled={disabled}
            onChange={(e) => onChange?.("required", e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-8 h-[18px] bg-gray-200 peer-checked:bg-green-600 rounded-full transition-colors peer-disabled:opacity-50 peer-disabled:cursor-not-allowed after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:rounded-full after:w-3 after:h-3 after:transition-transform peer-checked:after:translate-x-[14px]" />
        </label>
      </div>

    </div>
  );
}