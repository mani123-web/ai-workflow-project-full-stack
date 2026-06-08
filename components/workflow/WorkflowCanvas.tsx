"use client";
import { nodeTypes } from "./nodeTypes";
import { Node, ReactFlowInstance } from "reactflow";
import NodeConfigPanel from "./NodeConfigPanel";
import {
  ReactFlow, Background, Controls, MiniMap,
  addEdge, useNodesState, useEdgesState,
  Connection, Edge,
} from "reactflow";
import { useCallback, useEffect, useRef, useState } from "react";
import "reactflow/dist/style.css";
import NodePalette from "./NodePalette";
interface Props {
  workflowId?: string;
}

export default function WorkflowCanvas({
  workflowId,
}: Props) {
  const [showPalette, setShowPalette] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [rfInstance, setRfInstance] =
    useState<ReactFlowInstance | null>(null);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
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
    const name = prompt("name of workflow:"); 
  if (!name) return;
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

              type:
                "hybrid",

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
      }
    } catch {
      alert(
        "Save Failed"
      );
    }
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

      {/* Mobile Menu */}
      {/*
      <button
        onClick={() => setShowPalette(true)}
        className="md:hidden px-3 py-2 border rounded-lg"
      >
        ☰ Nodes
      </button>
      */}

      <button
        onClick={saveWorkflow}
        className="px-4 py-2 bg-slate-900 text-white rounded-lg"
      >
        Save Workflow
      </button>
    </div>

    {/* Main Layout */}
    <div className="flex flex-1 overflow-hidden">

      {/* Desktop Palette */}
      <div className=" md:shrink-0 min-h-0">
        <NodePalette />
      </div>

      {/* Canvas */}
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

      {/* Desktop Config */}
      {selectedNode && (
   <aside className="hidden w-40 shrink-0 md:block relative">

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

    {/* Mobile Node Drawer */}
    {/*
    
    {showPalette && (
      <div className="fixed inset-0 z-50 md:hidden">

        <div
          className="absolute inset-0 bg-black/50"
          onClick={() =>
            setShowPalette(false)
          }
        />

        <div className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl overflow-auto">

          <div className="flex justify-between items-center p-3 border-b">
            <h2 className="font-semibold">
              Workflow Nodes
            </h2>

            <button
              onClick={() =>
                setShowPalette(false)
              }
            >
              ✕
            </button>
          </div>

          <NodePalette />
        </div>
      </div>
    )}
*/}
    {/* Mobile Config Drawer */}
    {showConfig &&
      selectedNode && (
        <div className="fixed inset-0 z-50 md:hidden">

          <div
            className="absolute inset-0 bg-black/50"
            onClick={() =>
              setShowConfig(false)
            }
          />

          <div className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-hidden rounded-t-2xl bg-white shadow-xl">

            <div className="flex justify-between items-center p-3 border-b">

              <h2 className="font-semibold">
                Node Configuration
              </h2>

              <button
                onClick={() =>
                  setShowConfig(false)
                }
              >
                ✕
              </button>
            </div>

            <NodeConfigPanel
              selectedNode={
                selectedNode
              }
              updateNodeData={
                updateNodeData
              }
            />
          </div>
        </div>
      )}
  </div>
);

}
