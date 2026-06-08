import { connectDB }
from "@/lib/mongodb";

import FormResponse
from "@/models/FormResponse";

export default async function ResponsesPage({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {

  const { id } =
    await params;

  await connectDB();

  const responses =
    await FormResponse.find({
      formId: id,
    })
      .sort({
        createdAt: -1,
      })
      .lean();

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Form Responses
      </h1>

      <div className="space-y-4">

        {responses.map(
          (
            response: any
          ) => (
            <div
              key={
                response._id
              }
              className="border rounded-lg p-4 bg-white"
            >
              <pre>
                {JSON.stringify(
                  response.responses,
                  null,
                  2
                )}
              </pre>
            </div>
          )
        )}

      </div>
    </div>
  );
}