import type { Node, Edge } from '@xyflow/react';

// ─── Node Type Union ─────────────────────────────────────────────
export type WorkflowNodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

// ─── Individual Node Data Interfaces ─────────────────────────────
export interface KeyValuePair {
  key: string;
  value: string;
}

export interface StartNodeData {
  [key: string]: unknown;
  type: 'start';
  label: string;
  title: string;
  metadata: KeyValuePair[];
}

export interface TaskNodeData {
  [key: string]: unknown;
  type: 'task';
  label: string;
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: KeyValuePair[];
}

export interface ApprovalNodeData {
  [key: string]: unknown;
  type: 'approval';
  label: string;
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
}

export interface AutomatedStepNodeData {
  [key: string]: unknown;
  type: 'automated';
  label: string;
  title: string;
  actionId: string;
  actionParams: Record<string, string>;
}

export interface EndNodeData {
  [key: string]: unknown;
  type: 'end';
  label: string;
  endMessage: string;
  showSummary: boolean;
}

// ─── Discriminated Union ─────────────────────────────────────────
export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

// ─── React Flow Node/Edge Types ──────────────────────────────────
export type WorkflowNode = Node<WorkflowNodeData, WorkflowNodeType>;
export type WorkflowEdge = Edge;

// ─── Mock API Types ──────────────────────────────────────────────
export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationStep {
  nodeId: string;
  nodeTitle: string;
  nodeType: WorkflowNodeType;
  status: 'success' | 'warning' | 'error' | 'skipped';
  message: string;
  timestamp: number;
}

export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors: string[];
}

// ─── Validation Types ────────────────────────────────────────────
export interface ValidationError {
  nodeId?: string;
  message: string;
  severity: 'error' | 'warning';
}

// ─── Serialization ───────────────────────────────────────────────
export interface SerializedWorkflow {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  version: string;
  exportedAt: string;
}
