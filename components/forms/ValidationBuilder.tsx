"use client";

interface Props {
  field: any;
  index: number;

  onChange: (
    index: number,
    key: string,
    value: any
  ) => void;
}

export default function ValidationBuilder({
  field,
  index,
  onChange,
}: Props) {
  return (
    <div className="space-y-2">

      <input
        type="number"
        placeholder="Min Length"
        value={
          field.validation
            ?.minLength ||""
        }
        onChange={(e) =>
          onChange(
            index,
            "validation",
            {
              ...field.validation,
              minLength:
                Number(
                  e.target.value
                ),
            }
          )
        }
        className="w-full border rounded-lg p-2"
      />

      <input
        type="number"
        placeholder="Max Length"
        value={
          field.validation
            ?.maxLength || ""
        }
        onChange={(e) =>
          onChange(
            index,
            "validation",
            {
              ...field.validation,
              maxLength:
                Number(
                  e.target.value
                ),
            }
          )
        }
        className="w-full border rounded-lg p-2"
      />
    </div>
  );
}