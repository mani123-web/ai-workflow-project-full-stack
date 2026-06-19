"use client";

import { useEffect, useState } from "react";
import { Node } from "reactflow";
import CustomDropdown from "../shared/CustomDropdown";

interface Props {
  selectedNode: Node | null;
  updateNodeData: (nodeId: string, key: string, value: string) => void;
}

export default function NodeConfigPanel({
  selectedNode,
  updateNodeData,
}: Props) {
  const [forms, setForms] = useState([]);
  const [prompts, setPrompts] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/forms/all")
      .then((res) => res.json())
      .then((data) => {
        setForms(data.data || []);
      });
  }, []);
  // Fetch prompts
  useEffect(() => {
    const fetchPrompts = async () => {
      try {
        const response = await fetch("/api/prompts");

        const data = await response.json();

        if (data.success) {
          setPrompts(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch prompts", error);
      }
    };

    fetchPrompts();
  }, []);
  if (!selectedNode) return null;

  const type = selectedNode.type;

  const inputClass =
    "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-gray-400 placeholder-gray-400 mt-1";
  const disabledClass =
    "w-full border border-gray-100 rounded-lg px-3 py-2 mt-1 text-sm bg-gray-50 text-gray-500 cursor-not-allowed";
  const labelClass =
    "text-xs font-medium text-gray-500 uppercase tracking-wide";

  return (
    <div className="h-full w-full overflow-y-auto bg-white border-l border-gray-200">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200">
        <h2 className="text-sm font-semibold text-gray-800">Configuration</h2>
      </div>

      <div className="px-4 py-4 m-3 space-y-4">
        {/* Type */}
        <div className="bg-gray-50 rounded-lg px-3 py-2.5 border border-gray-100">
          <p className={labelClass}>Type</p>
          <p className="text-sm font-medium text-gray-800 mt-0.5 capitalize">
            {selectedNode.type}
          </p>
        </div>

        {/* Node ID */}
        {/* }
        <div className="bg-gray-50 rounded-lg px-3 py-2.5 border border-gray-100">
          <p className={labelClass}>Node ID</p>
          <p className="text-xs text-gray-500 mt-0.5 font-mono truncate">
            {selectedNode.id}
          </p>
        </div>
        */}

        <div className="border-t border-gray-100 pt-3">
          <p className={`${labelClass} mb-3`}>Properties</p>

          <div className="space-y-3">
            {type === "prompt" && (
              <div>
                <label className={labelClass}>Select Prompt</label>
                <CustomDropdown
                  options={[
                    { value: "", label: "Select Prompt" },
                    ...prompts.map((prompt: any) => ({
                      value: prompt._id,
                      label: prompt.name
                    }))
                  ]}
                  value={selectedNode.data?.promptId || ""}
                  onChange={(value) => {
                    console.log("Selected Prompt:", value);
                    updateNodeData(selectedNode.id, "promptId", value);
                  }}
                  placeholder="Select Prompt"
                />
              </div>
            )}

            {type === "email" && (
              <>
                <div>
                  <label className={labelClass}>
                    Recipient Email
                  </label>

                  <input
                    value={
                      selectedNode.data?.recipient || ""
                    }
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "recipient",
                        e.target.value
                      )
                    }
                    className={inputClass}
                    placeholder="user@example.com"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Subject
                  </label>

                  <input
                    value={
                      selectedNode.data?.subject || ""
                    }
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "subject",
                        e.target.value
                      )
                    }
                    className={inputClass}
                    placeholder="Resume Report"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Attach Generated PDF
                  </label>

                  <select
                    value={
                      selectedNode.data?.attachPdf ||
                      "true"
                    }
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "attachPdf",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  >
                    <option value="true">
                      Yes
                    </option>

                    <option value="false">
                      No
                    </option>
                  </select>
                </div>
              </>
            )}
            {type === "generatePDF" && (
              <>
                <div>
                  <label className={labelClass}>PDF Name</label>

                  <input
                    value={selectedNode.data?.pdfName || ""}
                    onChange={(e) =>
                      updateNodeData(selectedNode.id, "pdfName", e.target.value)
                    }
                    className={inputClass}
                    placeholder="Resume Report"
                  />
                </div>

                <div>
                  <label className={labelClass}>Upload To Cloudinary</label>

                  <select
                    value={selectedNode.data?.uploadToCloudinary || "true"}
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "uploadToCloudinary",
                        e.target.value,
                      )
                    }
                    className={inputClass}
                  >
                    <option value="true">Yes</option>

                    <option value="false">No</option>
                  </select>
                </div>
              </>
            )}
            {type === "fileUpload" && (
              <>
                <div>
                  <label className={labelClass}>Allowed File Types</label>

                  <input
                    value={selectedNode.data?.allowedTypes || ""}
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "allowedTypes",
                        e.target.value,
                      )
                    }
                    className={inputClass}
                    placeholder=".pdf,.docx,.png"
                  />
                </div>

                <div>
                  <label className={labelClass}>Max File Size (MB)</label>

                  <input
                    type="number"
                    value={selectedNode.data?.maxSize || ""}
                    onChange={(e) =>
                      updateNodeData(selectedNode.id, "maxSize", e.target.value)
                    }
                    className={inputClass}
                    placeholder="10"
                  />
                </div>

                <div>
                  <label className={labelClass}>Required</label>

                  <select
                    value={selectedNode.data?.required || "true"}
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "required",
                        e.target.value,
                      )
                    }
                    className={inputClass}
                  >
                    <option value="true">Yes</option>

                    <option value="false">No</option>
                  </select>
                </div>
              </>
            )}

            {type === "end" && (
              <>
                <div>
                  <label className={labelClass}>
                    Success Message
                  </label>

                  <input
                    value={
                      selectedNode.data?.successMessage || ""
                    }
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "successMessage",
                        e.target.value
                      )
                    }
                    className={inputClass}
                    placeholder="Workflow completed successfully"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Redirect URL (Optional)
                  </label>

                  <input
                    value={
                      selectedNode.data?.redirectUrl || ""
                    }
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "redirectUrl",
                        e.target.value
                      )
                    }
                    className={inputClass}
                    placeholder="/dashboard"
                  />
                </div>
              </>
            )}
            {type === "start" && (
              <>
                <div>
                  <label className={labelClass}>
                    Workflow Name
                  </label>

                  <input
                    value={
                      selectedNode.data?.workflowName || ""
                    }
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "workflowName",
                        e.target.value
                      )
                    }
                    className={inputClass}
                    placeholder="Resume Workflow"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Description
                  </label>

                  <textarea
                    value={
                      selectedNode.data?.description || ""
                    }
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "description",
                        e.target.value
                      )
                    }
                    rows={3}
                    className={`${inputClass} resize-none`}
                    placeholder="Workflow description"
                  />
                </div>
              </>
            )}


            {type === "condition" && (
              <>
                <div>
                  <label className={labelClass}>
                    Condition Type
                  </label>

                  <select
                    value={
                      selectedNode.data?.conditionType || ""
                    }
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "conditionType",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  >
                    <option value="">
                      Select Condition
                    </option>

                    <option value="equals">
                      Equals
                    </option>

                    <option value="contains">
                      Contains
                    </option>

                    <option value="greaterThan">
                      Greater Than
                    </option>

                    <option value="lessThan">
                      Less Than
                    </option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>
                    Field
                  </label>

                  <input
                    value={
                      selectedNode.data?.field || ""
                    }
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "field",
                        e.target.value
                      )
                    }
                    className={inputClass}
                    placeholder="Experience"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Value
                  </label>

                  <input
                    value={
                      selectedNode.data?.value || ""
                    }
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "value",
                        e.target.value
                      )
                    }
                    className={inputClass}
                    placeholder="2"
                  />
                </div>
              </>
            )}

            {type === "webhook" && (
              <>
                <div>
                  <label className={labelClass}>
                    Webhook URL
                  </label>

                  <input
                    value={
                      selectedNode.data?.url || ""
                    }
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "url",
                        e.target.value
                      )
                    }
                    className={inputClass}
                    placeholder="https://api.example.com/webhook"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    HTTP Method
                  </label>

                  <select
                    value={
                      selectedNode.data?.method ||
                      "POST"
                    }
                    onChange={(e) =>
                      updateNodeData(
                        selectedNode.id,
                        "method",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  >
                    <option value="POST">
                      POST
                    </option>

                    <option value="GET">
                      GET
                    </option>

                    <option value="PUT">
                      PUT
                    </option>

                    <option value="DELETE">
                      DELETE
                    </option>
                  </select>
                </div>
              </>
            )}

            {type === "formInput" && (
              <div>
                <label className={labelClass}>Select Form</label>
                <CustomDropdown
                  options={[
                    { value: "", label: "Select Form" },
                    ...forms.map((form: any) => ({
                      value: form._id,
                      label: form.name
                    }))
                  ]}
                  value={selectedNode.data?.formId || ""}
                  onChange={(value) =>
                    updateNodeData(selectedNode.id, "formId", value)
                  }
                  placeholder="Select Form"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
