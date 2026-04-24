import type {
  AutomationAction,
  SimulationResult,
  SimulationStep,
  WorkflowNode,
  WorkflowEdge,
  WorkflowNodeData,
} from '../types/workflow';

// ─── Simulated Network Delay ─────────────────────────────────────
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Safely extract a display title from any node data type. */
function getTitle(data: WorkflowNodeData): string {
  switch (data.type) {
    case 'start': return data.title || 'Start';
    case 'task': return data.title || 'Task';
    case 'approval': return data.title || 'Approval';
    case 'automated': return data.title || 'Automated';
    case 'end': return data.endMessage || 'End';
  }
}

// ─── GET /automations ────────────────────────────────────────────
const MOCK_AUTOMATIONS: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'send_slack', label: 'Send Slack Message', params: ['channel', 'message'] },
  { id: 'update_hris', label: 'Update HRIS Record', params: ['employeeId', 'field', 'value'] },
  { id: 'schedule_meeting', label: 'Schedule Meeting', params: ['title', 'attendees', 'date'] },
  { id: 'create_ticket', label: 'Create IT Ticket', params: ['title', 'priority', 'description'] },
];

export async function getAutomations(): Promise<AutomationAction[]> {
  await delay(400);
  return [...MOCK_AUTOMATIONS];
}

// ─── POST /simulate ──────────────────────────────────────────────
export async function simulateWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): Promise<SimulationResult> {
  await delay(800);

  const errors: string[] = [];
  const steps: SimulationStep[] = [];

  // Find start node
  const startNodes = nodes.filter((n) => (n.data as WorkflowNodeData).type === 'start');
  if (startNodes.length === 0) {
    errors.push('No Start node found. Every workflow must begin with a Start node.');
    return { success: false, steps: [], errors };
  }
  if (startNodes.length > 1) {
    errors.push('Multiple Start nodes detected. Only one Start node is allowed.');
  }

  // Find end nodes
  const endNodes = nodes.filter((n) => (n.data as WorkflowNodeData).type === 'end');
  if (endNodes.length === 0) {
    errors.push('No End node found. Every workflow must end with an End node.');
  }

  // Build adjacency map
  const adjacency = new Map<string, string[]>();
  for (const edge of edges) {
    const sources = adjacency.get(edge.source) || [];
    sources.push(edge.target);
    adjacency.set(edge.source, sources);
  }

  // BFS from start node
  const visited = new Set<string>();
  const queue: string[] = [startNodes[0].id];
  let stepIndex = 0;

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    if (visited.has(currentId)) continue;
    visited.add(currentId);

    const node = nodes.find((n) => n.id === currentId);
    if (!node) continue;

    const data = node.data as WorkflowNodeData;
    const step: SimulationStep = {
      nodeId: node.id,
      nodeTitle: getTitle(data),
      nodeType: data.type,
      status: 'success',
      message: '',
      timestamp: Date.now() + stepIndex * 1000,
    };

    // Simulate different behaviors per type
    switch (data.type) {
      case 'start':
        step.message = `Workflow started: "${data.title || 'Untitled'}"`;
        break;
      case 'task':
        if (!data.assignee) {
          step.status = 'warning';
          step.message = `Task "${data.title}" has no assignee — may be unattended.`;
        } else {
          step.message = `Task "${data.title}" assigned to ${data.assignee}.`;
        }
        break;
      case 'approval':
        if (!data.approverRole) {
          step.status = 'warning';
          step.message = `Approval "${data.title}" has no approver role defined.`;
        } else {
          step.message = `Approval requested from ${data.approverRole} for "${data.title}".`;
        }
        break;
      case 'automated':
        if (!data.actionId) {
          step.status = 'error';
          step.message = `Automated step "${data.title}" has no action configured.`;
        } else {
          const action = MOCK_AUTOMATIONS.find((a) => a.id === data.actionId);
          step.message = `Executing automated action: ${action?.label || data.actionId}.`;
        }
        break;
      case 'end':
        step.message = data.endMessage || 'Workflow completed successfully.';
        break;
    }

    steps.push(step);
    stepIndex++;

    // Enqueue connected nodes
    const neighbors = adjacency.get(currentId) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        queue.push(neighbor);
      }
    }
  }

  // Check for unreachable nodes
  const unreachable = nodes.filter((n) => !visited.has(n.id));
  for (const n of unreachable) {
    const data = n.data as WorkflowNodeData;
    errors.push(
      `Node "${getTitle(data)}" is not reachable from Start.`
    );
  }

  return {
    success: errors.length === 0,
    steps,
    errors,
  };
}
