import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Flag } from 'lucide-react';
import type { EndNodeData } from '../../types/workflow';

export function EndNode({ data, selected }: NodeProps) {
  const nodeData = data as unknown as EndNodeData;
  return (
    <div className={`workflow-node end-node ${selected ? 'selected' : ''}`}>
      <div className="node-header end-header">
        <Flag size={14} />
        <span>End</span>
      </div>
      <div className="node-body">
        <span className="node-title">{nodeData.endMessage || 'Workflow End'}</span>
      </div>
      <Handle type="target" position={Position.Top} className="handle handle-target" />
    </div>
  );
}
