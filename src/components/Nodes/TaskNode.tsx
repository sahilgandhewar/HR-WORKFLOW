import { Handle, Position, type NodeProps } from '@xyflow/react';
import { ClipboardList } from 'lucide-react';
import type { TaskNodeData } from '../../types/workflow';

export function TaskNode({ data, selected }: NodeProps) {
  const nodeData = data as unknown as TaskNodeData;
  return (
    <div className={`workflow-node task-node ${selected ? 'selected' : ''}`}>
      <div className="node-header task-header">
        <ClipboardList size={14} />
        <span>Task</span>
      </div>
      <div className="node-body">
        <span className="node-title">{nodeData.title || 'Untitled Task'}</span>
        {nodeData.assignee && (
          <span className="node-subtitle">👤 {nodeData.assignee}</span>
        )}
      </div>
      <Handle type="target" position={Position.Top} className="handle handle-target" />
      <Handle type="source" position={Position.Bottom} className="handle handle-source" />
    </div>
  );
}
