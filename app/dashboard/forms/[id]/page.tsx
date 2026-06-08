import FormBuilder
from "@/components/forms/FormBuilder";

export default async function FormEditor({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {
  const { id } =
    await params;

  return (
    <FormBuilder
      formId={id}
    />
  );
}