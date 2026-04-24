import type { WorkflowNode, WorkflowEdge, SerializedWorkflow } from '../types/workflow';

const CURRENT_VERSION = '1.0.0';

/**
 * Serialize workflow nodes and edges to a JSON-exportable object.
 */
export function serializeWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): SerializedWorkflow {
  return {
    nodes,
    edges,
    version: CURRENT_VERSION,
    exportedAt: new Date().toISOString(),
  };
}

/**
 * Deserialize a JSON object back to workflow nodes and edges.
 */
export function deserializeWorkflow(
  json: SerializedWorkflow
): { nodes: WorkflowNode[]; edges: WorkflowEdge[] } {
  return {
    nodes: json.nodes || [],
    edges: json.edges || [],
  };
}

/**
 * Download workflow as a JSON file.
 */
export function downloadWorkflowJson(nodes: WorkflowNode[], edges: WorkflowEdge[]): void {
  const data = serializeWorkflow(nodes, edges);
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `workflow-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Read a JSON file and return the deserialized workflow.
 */
export function importWorkflowJson(): Promise<{ nodes: WorkflowNode[]; edges: WorkflowEdge[] }> {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) {
        reject(new Error('No file selected'));
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const json = JSON.parse(ev.target?.result as string) as SerializedWorkflow;
          resolve(deserializeWorkflow(json));
        } catch {
          reject(new Error('Invalid JSON file'));
        }
      };
      reader.readAsText(file);
    };
    input.click();
  });
}
