"use client";
import { nodeTypes } from "./nodeTypes";
import { Node } from "reactflow";
import NodeConfigPanel from "./NodeConfigPanel";
import {
  ReactFlow, Background, Controls, MiniMap,
  addEdge, useNodesState, useEdgesState,
  Connection, Edge,
} from "reactflow";
import { useCallback, useEffect, useRef, useState } from "react";
import "reactflow/dist/style.css";
import NodePalette from "./NodePalette";
import Link from "next/link";
interface Props {
  workflowId?: string;
}

export default function WorkflowCanvas({
  workflowId,
}: Props) {
  
  //node delete edge delete if wrong drag and drop 
  const onNodesDelete = useCallback((deletedNodes: Node[]) => {
  setNodes((nds) =>
    nds.filter((n) => !deletedNodes.find((d) => d.id === n.id))
  );
}, []);

const onEdgesDelete = useCallback((deletedEdges: Edge[]) => {
  setEdges((eds) =>
    eds.filter((e) => !deletedEdges.find((d) => d.id === e.id))
  );
}, []);

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [rfInstance, setRfInstance] = useState<any>(null);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  //node slection state and handleer
const [
  selectedNode,
  setSelectedNode,
] = useState<Node | null>(
  null
);
const onNodeClick = (
  _: any,
  node: Node
) => {
  setSelectedNode(node);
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
const loadWorkflow =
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
  };
  useEffect(() => {
  if (workflowId) {
    loadWorkflow(workflowId);
  }
}, [workflowId]);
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
    <div className="flex h-full m-2 p-2 bg-slate-100">
       {/* ✅ Save button — canvas ke upar */}
      <div className="flex justify-end p-2 border-b bg-white">
        <button
         onClick={saveWorkflow}
          className="px-4 py-2 bg-slate-900 text-white rounded-lg"
        >
          Save Workflow
        </button>
      </div>
 
   
      <NodePalette />
      <div className="flex-1" ref={reactFlowWrapper}>
        <ReactFlow style={{ width: "100%", height: "100%" }}
          nodes={nodes}       
          edges={edges}   
          nodeTypes={nodeTypes} 
           onNodeClick={onNodeClick}    
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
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
    <NodeConfigPanel
  selectedNode={selectedNode}
  updateNodeData={
    updateNodeData
  }
/>
    </div>
  );
}