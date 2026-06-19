import PromptBuilder from "@/components/prompts/PromptBuilder";

export default async function EditPromptPage({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {
  const { id } =
    await params;

  return (
    <div className="h-full overflow-y-auto p-6">
      <PromptBuilder
        promptId={id}
      />
    </div>
  );
}