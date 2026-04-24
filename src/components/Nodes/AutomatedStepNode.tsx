import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Zap } from 'lucide-react';
import type { AutomatedStepNodeData } from '../../types/workflow';

export function AutomatedStepNode({ data, selected }: NodeProps) {
  const nodeData = data as unknown as AutomatedStepNodeData;
  return (
    <div className={`workflow-node automated-node ${selected ? 'selected' : ''}`}>
      <div className="node-header automated-header">
        <Zap size={14} />
        <span>Automated</span>
      </div>
      <div className="node-body">
        <span className="node-title">{nodeData.title || 'Automated Step'}</span>
        {nodeData.actionId && (
          <span className="node-subtitle">⚡ {nodeData.actionId}</span>
        )}
      </div>
      <Handle type="target" position={Position.Top} className="handle handle-target" />
      <Handle type="source" position={Position.Bottom} className="handle handle-source" />
    </div>
  );
}
