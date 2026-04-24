import type { WorkflowNode, WorkflowEdge, ValidationError, WorkflowNodeData } from '../types/workflow';

/** Helper to safely extract a display title from any node data type. */
function getNodeTitle(data: WorkflowNodeData): string {
  switch (data.type) {
    case 'start': return data.title || 'Start';
    case 'task': return data.title || 'Task';
    case 'approval': return data.title || 'Approval';
    case 'automated': return data.title || 'Automated';
    case 'end': return data.endMessage || 'End';
  }
}

/**
 * Validates workflow graph structure and returns a list of errors/warnings.
 */
export function validateWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): ValidationError[] {
  const errors: ValidationError[] = [];

  // 1. Check for Start node
  const startNodes = nodes.filter((n) => (n.data as WorkflowNodeData).type === 'start');
  if (startNodes.length === 0) {
    errors.push({ message: 'Workflow must have at least one Start node.', severity: 'error' });
  } else if (startNodes.length > 1) {
    startNodes.forEach((n) => {
      errors.push({
        nodeId: n.id,
        message: 'Only one Start node is allowed.',
        severity: 'error',
      });
    });
  }

  // 2. Check for End node
  const endNodes = nodes.filter((n) => (n.data as WorkflowNodeData).type === 'end');
  if (endNodes.length === 0) {
    errors.push({ message: 'Workflow must have at least one End node.', severity: 'error' });
  }

  // 3. Check for disconnected nodes
  const connectedNodeIds = new Set<string>();
  edges.forEach((edge) => {
    connectedNodeIds.add(edge.source);
    connectedNodeIds.add(edge.target);
  });

  if (nodes.length > 1) {
    nodes.forEach((node) => {
      if (!connectedNodeIds.has(node.id)) {
        const data = node.data as WorkflowNodeData;
        errors.push({
          nodeId: node.id,
          message: `Node "${getNodeTitle(data)}" is not connected to any other node.`,
          severity: 'warning',
        });
      }
    });
  }

  // 4. Check Start node has no incoming edges
  if (startNodes.length === 1) {
    const startId = startNodes[0].id;
    const hasIncoming = edges.some((e) => e.target === startId);
    if (hasIncoming) {
      errors.push({
        nodeId: startId,
        message: 'Start node should not have incoming connections.',
        severity: 'warning',
      });
    }
  }

  // 5. Check End node has no outgoing edges
  endNodes.forEach((endNode) => {
    const hasOutgoing = edges.some((e) => e.source === endNode.id);
    if (hasOutgoing) {
      errors.push({
        nodeId: endNode.id,
        message: 'End node should not have outgoing connections.',
        severity: 'warning',
      });
    }
  });

  // 6. Detect cycles via DFS
  const adjacency = new Map<string, string[]>();
  edges.forEach((edge) => {
    const sources = adjacency.get(edge.source) || [];
    sources.push(edge.target);
    adjacency.set(edge.source, sources);
  });

  const WHITE = 0, GRAY = 1, BLACK = 2;
  const color = new Map<string, number>();
  nodes.forEach((n) => color.set(n.id, WHITE));

  function dfs(nodeId: string): boolean {
    color.set(nodeId, GRAY);
    const neighbors = adjacency.get(nodeId) || [];
    for (const neighbor of neighbors) {
      if (color.get(neighbor) === GRAY) {
        return true; // cycle found
      }
      if (color.get(neighbor) === WHITE) {
        if (dfs(neighbor)) return true;
      }
    }
    color.set(nodeId, BLACK);
    return false;
  }

  let hasCycle = false;
  for (const node of nodes) {
    if (color.get(node.id) === WHITE) {
      if (dfs(node.id)) {
        hasCycle = true;
        break;
      }
    }
  }

  if (hasCycle) {
    errors.push({ message: 'Cycle detected in workflow. Workflows must be acyclic.', severity: 'error' });
  }

  // 7. Node-specific validation
  nodes.forEach((node) => {
    const data = node.data as WorkflowNodeData;
    switch (data.type) {
      case 'task':
        if (!data.title) {
          errors.push({ nodeId: node.id, message: 'Task node requires a title.', severity: 'error' });
        }
        break;
      case 'approval':
        if (!data.title) {
          errors.push({ nodeId: node.id, message: 'Approval node requires a title.', severity: 'error' });
        }
        break;
      case 'automated':
        if (!data.actionId) {
          errors.push({ nodeId: node.id, message: 'Automated step requires an action to be selected.', severity: 'error' });
        }
        break;
    }
  });

  return errors;
}
