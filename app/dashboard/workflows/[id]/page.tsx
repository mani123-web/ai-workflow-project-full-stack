import WorkflowCanvas from "@/components/workflow/WorkflowCanvas";

export default async function WorkflowEditor({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {
  const { id } =
    await params;

  return (
    <WorkflowCanvas
      workflowId={id}
    />
  );
}