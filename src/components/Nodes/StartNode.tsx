import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Play } from 'lucide-react';
import type { StartNodeData } from '../../types/workflow';

export function StartNode({ data, selected }: NodeProps) {
  const nodeData = data as unknown as StartNodeData;
  return (
    <div className={`workflow-node start-node ${selected ? 'selected' : ''}`}>
      <div className="node-header start-header">
        <Play size={14} />
        <span>Start</span>
      </div>
      <div className="node-body">
        <span className="node-title">{nodeData.title || 'Start'}</span>
      </div>
      <Handle type="source" position={Position.Bottom} className="handle handle-source" />
    </div>
  );
}
