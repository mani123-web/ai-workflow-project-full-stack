"use client";

import { Node } from "reactflow";

interface Props {
  selectedNode: Node | null;
  updateNodeData: (
    nodeId: string,
    key: string,
    value: string
  ) => void;
}

export default function NodeConfigPanel({
  selectedNode,
  updateNodeData,
}: Props) {
  if (!selectedNode) {
    return null// (
     // <div className="h-full w-full bg-white p-4 text-sm text-slate-500">
        //Select a node to configure it.
     // </div>
   // );
  }

  const type = selectedNode.type;

  return (
    <div className="h-full w-full overflow-y-auto border-l bg-sky-50 p-4">
      <h2 className="font-semibold text-lg mb-4">
        Node Configuration
      </h2>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium">
            Node Type
          </label>
          <input
            value={selectedNode.type}
            disabled
            className="w-full border rounded-lg p-2 mt-1 bg-slate-100"
          />
        </div>

        <div>
          <label className="text-sm font-medium">
            Node ID
          </label>
          <input
            value={selectedNode.id}
            disabled
            className="w-full border rounded-lg p-2 mt-1 bg-slate-100"
          />
        </div>

        {/* ✅ Prompt Node */}
        {type === "prompt" && (
          <div>
            <label className="text-sm font-medium">Prompt</label>
            <textarea
              value={selectedNode.data?.prompt || ""}
              onChange={(e) =>
                updateNodeData(selectedNode.id, "prompt", e.target.value)
              }
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
        )}

        {/* ✅ Email Node */}
        {type === "email" && (
          <div>
            <label className="text-sm font-medium">Recipient</label>
            <input
              value={selectedNode.data?.recipient || ""}
              onChange={(e) =>
                updateNodeData(selectedNode.id, "recipient", e.target.value)
              }
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
        )}

        {/* ✅ Generate PDF Node */}
        {type === "generatePDF" && (
          <div>
            <label className="text-sm font-medium">Template Name</label>
            <input
              value={selectedNode.data?.template || ""}
              onChange={(e) =>
                updateNodeData(selectedNode.id, "template", e.target.value)
              }
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
        )}

        {/* ✅ Cloudinary Storage Node */}
        {type === "cloudinaryStorage" && (
          <div>
            <label className="text-sm font-medium">Folder</label>
            <input
              value={selectedNode.data?.folder || ""}
              onChange={(e) =>
                updateNodeData(selectedNode.id, "folder", e.target.value)
              }
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
        )}

        {/* delay node  */}
        {selectedNode.type === "delay" && (
  <input
    type="number"
    placeholder="Delay Seconds"
    value={
      selectedNode.data?.delaySeconds || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "delaySeconds",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}

{/*form selector node */}
{selectedNode.type === "formSelector" && (
  <input
    placeholder="Form Id"
    value={
      selectedNode.data?.formId || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "formId",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}

{/*FormValidationNode */}
{selectedNode.type === "formValidation" && (
  <input
    placeholder="Validation Rule"
    value={
      selectedNode.data?.validationRule || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "validationRule",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}

{/* AImodel Node */}
{selectedNode.type === "aiModel" && (
  <input
    placeholder="Gemini 2.5 Flash"
    value={
      selectedNode.data?.model || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "model",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}

{/*ai output node */}
{selectedNode.type === "aiOutput" && (
  <input
    placeholder="Output Variable"
    value={
      selectedNode.data?.outputVariable || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "outputVariable",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}
{/*generateDocx node */}
{selectedNode.type === "generateDOCX" && (
  <input
    placeholder="Template Name"
    value={
      selectedNode.data?.template || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "template",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}

{/* merge pdf node */}
{selectedNode.type === "mergePDF" && (
  <input
    placeholder="Merge Strategy"
    value={
      selectedNode.data?.mergeStrategy || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "mergeStrategy",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}
{/* download file node */}
{selectedNode.type === "downloadFile" && (
  <input
    placeholder="File Source"
    value={
      selectedNode.data?.fileSource || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "fileSource",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}

{/* delete file node */}
{selectedNode.type === "deleteFile" && (
  <input
    placeholder="File Id"
    value={
      selectedNode.data?.fileId || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "fileId",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}

{/*file upload node */}
{selectedNode.type === "fileUpload" && (
  <input
    placeholder="Allowed File Type"
    value={
      selectedNode.data?.allowedType || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "allowedType",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}

{/* notification node */}
{selectedNode.type === "notification" && (
  <textarea
    placeholder="Notification Message"
    value={
      selectedNode.data?.message || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "message",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}
{/* webhook action node */}
{selectedNode.type === "webhookAction" && (
  <input
    placeholder="Webhook URL"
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
    className="w-full border rounded-lg p-2"
  />
)}
{/* start node config*/}
{selectedNode.type === "start" && (
  <input
    placeholder="Workflow Type"
    value={
      selectedNode.data?.workflowType || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "workflowType",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}
{/* end node config */}
{selectedNode.type === "end" && (
  <input
    placeholder="Success Message"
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
    className="w-full border rounded-lg p-2"
  />
)}
{/* condition code config  */}
{selectedNode.type === "condition" && (
  <input
    placeholder="Condition Expression"
    value={
      selectedNode.data?.condition || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "condition",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}

{/*webhook config  */}
{selectedNode.type === "webhook" && (
  <input
    placeholder="Webhook URL"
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
    className="w-full border rounded-lg p-2"
  />
)}

{/* form input config */}
{selectedNode.type === "formInput" && (
  <input
    placeholder="Field Name"
    value={
      selectedNode.data?.fieldName || ""
    }
    onChange={(e) =>
      updateNodeData(
        selectedNode.id,
        "fieldName",
        e.target.value
      )
    }
    className="w-full border rounded-lg p-2"
  />
)}
      </div>
    </div>
  );
}
