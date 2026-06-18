"use client";
import { useRouter } from "next/navigation";
import { nodeTypes as baseNodeTypes } from "./nodeTypes";
import { Node, ReactFlowInstance } from "reactflow";
import NodeConfigPanel from "./NodeConfigPanel";
import {
  ReactFlow, Background, Controls, MiniMap,
  addEdge, useNodesState, useEdgesState,
  Connection, Edge,
} from "reactflow";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "reactflow/dist/style.css";
import NodePalette from "./NodePalette";
interface Props {
  workflowId?: string;
}

export default function WorkflowCanvas({
  workflowId,
}: Props) {
  const nodeTypes = useMemo(() => baseNodeTypes, []);
  const router = useRouter();
  const [showPalette, setShowPalette] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [rfInstance, setRfInstance] =
    useState<ReactFlowInstance | null>(null);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [workflowType, setWorkflowType] = useState<"form" | "ai" | "hybrid">("hybrid");
  //node delete edge delete if wrong drag and drop 
  const onNodesDelete = useCallback((deletedNodes: Node[]) => {
  setNodes((nds) =>
    nds.filter((n) => !deletedNodes.find((d) => d.id === n.id))
  );
}, [setNodes]);

const onEdgesDelete = useCallback((deletedEdges: Edge[]) => {
  setEdges((eds) =>
    eds.filter((e) => !deletedEdges.find((d) => d.id === e.id))
  );
}, [setEdges]);

  //node slection state and handleer
const [
  selectedNode,
  setSelectedNode,
] = useState<Node | null>(
  null
);

const onNodeClick = (
  _: React.MouseEvent,
  node: Node
) => {
  setSelectedNode(node);
  setShowConfig(true);
};
  const onConnect = useCallback(
    (params: Edge | Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData("application/reactflow");
      if (!type || !rfInstance || !reactFlowWrapper.current) return;
      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = rfInstance.screenToFlowPosition({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const newNode = {
        id: crypto.randomUUID(),
        type,
        position,
        data: { label: type },
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [setNodes, rfInstance],
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

//load workflow
const loadWorkflow = useCallback(
  async (
    workflowId: string
  ) => {
    try {
      const res =
        await fetch(
          `/api/workflows/${workflowId}`
        );

      const result =
        await res.json();

      if (
        result.success
      ) {
        setNodes(
          result.data
            .nodes || []
        );

        setEdges(
          result.data
            .edges || []
        );
        
        // Set the workflow type when loading existing workflow
        if (result.data.type) {
          setWorkflowType(result.data.type);
        }
      }
    } catch (
      error
    ) {
      console.error(
        error
      );
    }
  },
  [setEdges, setNodes]
);
  useEffect(() => {
  if (workflowId) {
    loadWorkflow(workflowId);
  }
}, [loadWorkflow, workflowId]);
  //save workflow
  const saveWorkflow =
  async () => {
    if (nodes.length === 0) {
    alert("Please add at least one node before saving.");
    return;
  }
    
    // If workflowId exists, we're editing an existing workflow
    if (workflowId) {
      // Update existing workflow
      try {
        const res = await fetch(`/api/workflows/${workflowId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nodes,
            edges,
          }),
        });

        const result = await res.json();
        
        if (result.success) {
          alert("Workflow Updated Successfully!");
          // Stay on the current page after update
        } else {
          alert(`Update Failed: ${result.message || "Unknown error"}`);
        }
      } catch (err: any) {
        alert("Update Failed");
        console.error(err);
      }
      return;
    }
    
    // Creating new workflow
    const name = prompt("Name of workflow:"); 
  if (!name) return;
  
    if (name.length < 3 || name.length > 100) {
      alert("Workflow name must be between 3 and 100 characters.");
      return;
    }
  
    const type = prompt("Select workflow type:\n- form\n- ai\n- hybrid", "hybrid")?.toLowerCase();
    if (!type || !["form", "ai", "hybrid"].includes(type)) {
      alert("Invalid type. Please select form, ai, or hybrid.");
      return;
    }
    setWorkflowType(type as "form" | "ai" | "hybrid");
  
    try {
      const res =
        await fetch(
          "/api/workflows",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              name,

              type,

              nodes,

              edges,
            }),
          }
        );

      const result =
        await res.json();
        console.log(nodes);
        console.log(result);

      if (
        result.success
      ) {
        alert(
          "Workflow Saved"
        );
        // Clear canvas after successful save (only for new workflows)
        if (!workflowId) {
          resetCanvas();
        } else {
          router.push("/dashboard/workflows");
        }
      } else {
        alert(
          `Save Failed: ${result.message || "Unknown error"}`
        );
      }
    } catch(err:any) {
      alert(
        "Save Failed"
      );
      alert(err.message);
    }
  };

  const resetCanvas = () => {
    setNodes([]);
    setEdges([]);
    setSelectedNode(null);
    setWorkflowType("hybrid");
  };
const updateNodeData = (
  nodeId: string,
  key: string,
  value: string
) => {
  setNodes((nds) =>
    nds.map((node) => {
      if (node.id === nodeId) {
        const updated = {
          ...node,
          data: {
            ...node.data,
            [key]: value,
          },
        };

        if (
          selectedNode?.id === nodeId
        ) {
          setSelectedNode(
            updated as Node
          );
        }

        return updated;
      }

      return node;
    })
  );
};

return (
  <div className="flex flex-col h-screen bg-slate-100">

    {/* Header */}
    <div className="flex items-center justify-end p-2 bg-white border-b">

      <div className="flex gap-2">
        {workflowId && (
          <button
            onClick={() => router.push(`/dashboard/workflows/${workflowId}/execute`)}
            className="px-4 py-2 bg-slate-700 text-white rounded-lg text-sm font-medium"
          >
             Run Workflow
          </button>
        )}
        <button
          onClick={saveWorkflow}
          className="px-4 py-2 bg-slate-700 text-white rounded-lg"
        >
          {workflowId ? "Update Workflow" : "Save Workflow"}
        </button>
      </div>
    </div>

    {/* Main Layout */}
    <div className="flex flex-1 overflow-hidden">
      <div className=" md:shrink-0 min-h-0">
        <NodePalette />
      </div>

      <div
        ref={reactFlowWrapper}
        className="flex-1 min-w-0"
      >
        <ReactFlow
          style={{
            width: "100%",
            height: "100%",
          }}
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodeClick={onNodeClick}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodesDelete={onNodesDelete}
          onEdgesDelete={onEdgesDelete}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onInit={setRfInstance}
          deleteKeyCode={["Backspace", "Delete"]}
          fitView
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>
      {selectedNode && (
   <aside className="hidden w-46 shrink-0 md:block relative">

  {selectedNode && (
    <button
      onClick={() => setSelectedNode(null)}
      className="absolute top-2 right-2 z-50 text-lg text-red-300 font-bold border-2 border-green-50"
    >
      ✕
    </button>
  )}

  <NodeConfigPanel
    selectedNode={selectedNode}
    updateNodeData={updateNodeData}
  />

</aside>
)}
    </div>
    {/* Mobile Config Drawer */}
 <div className="md:hidden shrink-0 border-t bg-white max-h-52 overflow-y-auto relative">
  {selectedNode && (
    <button
      onClick={() => setSelectedNode(null)}
      className="absolute top-2 right-2 z-50 text-lg text-red-300 font-bold"
    >
      ✕
    </button>
  )}
  <NodeConfigPanel
    selectedNode={selectedNode}
    updateNodeData={updateNodeData}
  />
</div>

  </div>
);

}
