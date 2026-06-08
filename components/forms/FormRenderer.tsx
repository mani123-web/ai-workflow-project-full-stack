"use client";

interface Props {
  fields: any[];
}

export default function FormRenderer({
  fields,
}: Props) {
  return (
    <form className="space-y-4">

      {fields.map(
        (field, index) => {

          switch (
            field.type
          ) {

            case "text":
            case "email":
            case "number":
            case "date":
              return (
                <div
                  key={index}
                >
                  <label className="block mb-1 font-medium">
                    {
                      field.label
                    }
                  </label>

                  <input
                    type={
                      field.type
                    }
                    placeholder={
                      field.placeholder
                    }
                    className="w-full border rounded-lg p-2"
                  />
                </div>
              );

            case "textarea":
              return (
                <div
                  key={index}
                >
                  <label className="block mb-1 font-medium">
                    {
                      field.label
                    }
                  </label>

                  <textarea
                    placeholder={
                      field.placeholder
                    }
                    className="w-full border rounded-lg p-2"
                  />
                </div>
              );

            case "file":
              return (
                <div
                  key={index}
                >
                  <label className="block mb-1 font-medium">
                    {
                      field.label
                    }
                  </label>

                  <input
                    type="file"
                    className="w-full border rounded-lg p-2"
                  />
                </div>
              );

            case "select":
              return (
                <div
                  key={index}
                >
                  <label className="block mb-1 font-medium">
                    {
                      field.label
                    }
                  </label>

                  <select className="w-full border rounded-lg p-2">

                    {field.options?.map(
                      (
                        option: string,
                        idx: number
                      ) => (
                        <option
                          key={
                            idx
                          }
                        >
                          {
                            option
                          }
                        </option>
                      )
                    )}

                  </select>
                </div>
              );

            case "radio":
              return (
                <div
                  key={index}
                >
                  <label className="block font-medium mb-2">
                    {
                      field.label
                    }
                  </label>

                  {field.options?.map(
                    (
                      option: string,
                      idx: number
                    ) => (
                      <label
                        key={idx}
                        className="flex gap-2"
                      >
                        <input
                          type="radio"
                          name={
                            field.label
                          }
                        />

                        {
                          option
                        }
                      </label>
                    )
                  )}
                </div>
              );

            case "checkbox":
              return (
                <div
                  key={index}
                >
                  <label className="block font-medium mb-2">
                    {
                      field.label
                    }
                  </label>

                  {field.options?.map(
                    (
                      option: string,
                      idx: number
                    ) => (
                      <label
                        key={idx}
                        className="flex gap-2"
                      >
                        <input type="checkbox" />

                        {
                          option
                        }
                      </label>
                    )
                  )}
                </div>
              );

            default:
              return null;
          }
        }
      )}

      <button
        type="submit"
        className="px-4 py-2 bg-slate-900 text-white rounded-lg"
      >
        Submit
      </button>

    </form>
  );
}