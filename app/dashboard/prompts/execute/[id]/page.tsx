import PromptExecutor
from "@/components/prompts/PromptExecutor";

export default async function ExecutePromptPage(
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  const { id } =
    await params;

  return (
    <PromptExecutor
      promptId={id}
    />
  );
}