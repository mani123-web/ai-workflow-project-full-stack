import FormBuilder from "@/components/forms/FormBuilder";

export default function FormBuilderPage() {
  return (
    <div className="min-h-screen bg-sky-50 ">
      <h1 className="text-2xl font-bold m-2 p-3">
        Form Builder
      </h1>

      <FormBuilder />
    </div>
  );
}