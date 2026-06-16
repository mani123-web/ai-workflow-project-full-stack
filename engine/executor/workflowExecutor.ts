import { createExecutionContext } from "./executionContext";
import { executeNode } from "./nodeExecutor";

function buildAdjacency(edges: any[]): Record<string, { target: string; handle?: string }[]> {
  const map: Record<string, { target: string; handle?: string }[]> = {};
  for (const edge of edges) {
    if (!map[edge.source]) map[edge.source] = [];
    map[edge.source].push({ target: edge.target, handle: edge.sourceHandle });
  }
  return map;
}

function findStartNode(nodes: any[]): any {
  return nodes.find((n) => n.type === "start");
}

export async function runWorkflow(
  workflow: any,
  options: { executionId: string; userId: string; initialVars?: Record<string, any> }
): Promise<{ variables: Record<string, any>; logs: string[] }> {
  const { nodes = [], edges = [] } = workflow;
  const ctx = createExecutionContext(
    workflow._id.toString(),
    options.executionId,
    options.userId,
    options.initialVars
  );

  const adjacency = buildAdjacency(edges);
  const nodeMap: Record<string, any> = {};
  for (const node of nodes) nodeMap[node.id] = node;

  const startNode = findStartNode(nodes);
  if (!startNode) throw new Error("Workflow has no start node");

  const visited = new Set<string>();
  const queue: string[] = [startNode.id];

  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    if (visited.has(nodeId)) continue;
    visited.add(nodeId);

    const node = nodeMap[nodeId];
    if (!node) continue;

    const result = await executeNode(node, ctx);
    const outgoing = adjacency[nodeId] || [];

    if (node.type === "condition") {
      const handle = result === true ? "true" : "false";
      for (const edge of outgoing) {
        if (!edge.handle || edge.handle === handle) {
          if (!visited.has(edge.target)) queue.push(edge.target);
        }
      }
    } else {
      for (const edge of outgoing) {
        if (!visited.has(edge.target)) queue.push(edge.target);
      }
    }
  }

  return { variables: ctx.variables, logs: ctx.logs };
}
