"use client";

import FormRenderer from "./FormRenderer";

interface Props {
  fields: any[];
}

export default function FormPreview({
  fields,
}: Props) {
  return (
    <div className="border rounded-xl p-5 bg-white">

      <h2 className="text-xl font-semibold mb-4">
        Form Preview
      </h2>

      <FormRenderer
        fields={fields}
      />

    </div>
  );
}