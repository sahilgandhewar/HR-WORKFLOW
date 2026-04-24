import React, { createContext, useReducer, useCallback, type ReactNode } from 'react';
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  type NodeChange,
  type EdgeChange,
  type Connection,
  type Node,
} from '@xyflow/react';
import type { WorkflowNode, WorkflowEdge, WorkflowNodeData } from '../types/workflow';

// ─── State ───────────────────────────────────────────────────────
interface WorkflowState {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodeId: string | null;
}

const initialState: WorkflowState = {
  nodes: [],
  edges: [],
  selectedNodeId: null,
};

// ─── Actions ─────────────────────────────────────────────────────
type WorkflowAction =
  | { type: 'SET_NODES'; payload: WorkflowNode[] }
  | { type: 'SET_EDGES'; payload: WorkflowEdge[] }
  | { type: 'ADD_NODE'; payload: WorkflowNode }
  | { type: 'UPDATE_NODE_DATA'; payload: { id: string; data: Partial<WorkflowNodeData> } }
  | { type: 'DELETE_NODE'; payload: string }
  | { type: 'SELECT_NODE'; payload: string | null }
  | { type: 'APPLY_NODE_CHANGES'; payload: NodeChange[] }
  | { type: 'APPLY_EDGE_CHANGES'; payload: EdgeChange[] }
  | { type: 'ADD_EDGE'; payload: Connection }
  | { type: 'IMPORT_WORKFLOW'; payload: { nodes: WorkflowNode[]; edges: WorkflowEdge[] } };

// ─── Reducer ─────────────────────────────────────────────────────
function workflowReducer(state: WorkflowState, action: WorkflowAction): WorkflowState {
  switch (action.type) {
    case 'SET_NODES':
      return { ...state, nodes: action.payload };
    case 'SET_EDGES':
      return { ...state, edges: action.payload };
    case 'ADD_NODE':
      return { ...state, nodes: [...state.nodes, action.payload] };
    case 'UPDATE_NODE_DATA':
      return {
        ...state,
        nodes: state.nodes.map((node) =>
          node.id === action.payload.id
            ? { ...node, data: { ...node.data, ...action.payload.data } as WorkflowNodeData }
            : node
        ),
      };
    case 'DELETE_NODE':
      return {
        ...state,
        nodes: state.nodes.filter((n) => n.id !== action.payload),
        edges: state.edges.filter(
          (e) => e.source !== action.payload && e.target !== action.payload
        ),
        selectedNodeId: state.selectedNodeId === action.payload ? null : state.selectedNodeId,
      };
    case 'SELECT_NODE':
      return { ...state, selectedNodeId: action.payload };
    case 'APPLY_NODE_CHANGES': {
      const newNodes = applyNodeChanges(action.payload, state.nodes as Node[]) as WorkflowNode[];
      // Check if the selected node was removed
      const selectedStillExists = state.selectedNodeId
        ? newNodes.some((n) => n.id === state.selectedNodeId)
        : true;
      return {
        ...state,
        nodes: newNodes,
        selectedNodeId: selectedStillExists ? state.selectedNodeId : null,
      };
    }
    case 'APPLY_EDGE_CHANGES':
      return { ...state, edges: applyEdgeChanges(action.payload, state.edges) };
    case 'ADD_EDGE':
      return { ...state, edges: addEdge({ ...action.payload, type: 'smoothstep', animated: true }, state.edges) };
    case 'IMPORT_WORKFLOW':
      return { ...state, nodes: action.payload.nodes, edges: action.payload.edges, selectedNodeId: null };
    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────
interface WorkflowContextValue extends WorkflowState {
  dispatch: React.Dispatch<WorkflowAction>;
  addNode: (node: WorkflowNode) => void;
  updateNodeData: (id: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (id: string) => void;
  selectNode: (id: string | null) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  importWorkflow: (nodes: WorkflowNode[], edges: WorkflowEdge[]) => void;
}

export const WorkflowContext = createContext<WorkflowContextValue | null>(null);

// ─── Provider ────────────────────────────────────────────────────
export function WorkflowProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(workflowReducer, initialState);

  const addNode = useCallback(
    (node: WorkflowNode) => dispatch({ type: 'ADD_NODE', payload: node }),
    []
  );

  const updateNodeData = useCallback(
    (id: string, data: Partial<WorkflowNodeData>) =>
      dispatch({ type: 'UPDATE_NODE_DATA', payload: { id, data } }),
    []
  );

  const deleteNode = useCallback(
    (id: string) => dispatch({ type: 'DELETE_NODE', payload: id }),
    []
  );

  const selectNode = useCallback(
    (id: string | null) => dispatch({ type: 'SELECT_NODE', payload: id }),
    []
  );

  const onNodesChange = useCallback(
    (changes: NodeChange[]) =>
      dispatch({ type: 'APPLY_NODE_CHANGES', payload: changes }),
    []
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) =>
      dispatch({ type: 'APPLY_EDGE_CHANGES', payload: changes }),
    []
  );

  const onConnect = useCallback(
    (connection: Connection) => dispatch({ type: 'ADD_EDGE', payload: connection }),
    []
  );

  const importWorkflow = useCallback(
    (nodes: WorkflowNode[], edges: WorkflowEdge[]) =>
      dispatch({ type: 'IMPORT_WORKFLOW', payload: { nodes, edges } }),
    []
  );

  return (
    <WorkflowContext.Provider
      value={{
        ...state,
        dispatch,
        addNode,
        updateNodeData,
        deleteNode,
        selectNode,
        onNodesChange,
        onEdgesChange,
        onConnect,
        importWorkflow,
      }}
    >
      {children}
    </WorkflowContext.Provider>
  );
}
