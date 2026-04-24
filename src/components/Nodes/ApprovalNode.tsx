import { Handle, Position, type NodeProps } from '@xyflow/react';
import { ShieldCheck } from 'lucide-react';
import type { ApprovalNodeData } from '../../types/workflow';

export function ApprovalNode({ data, selected }: NodeProps) {
  const nodeData = data as unknown as ApprovalNodeData;
  return (
    <div className={`workflow-node approval-node ${selected ? 'selected' : ''}`}>
      <div className="node-header approval-header">
        <ShieldCheck size={14} />
        <span>Approval</span>
      </div>
      <div className="node-body">
        <span className="node-title">{nodeData.title || 'Approval Step'}</span>
        {nodeData.approverRole && (
          <span className="node-subtitle">🛡️ {nodeData.approverRole}</span>
        )}
      </div>
      <Handle type="target" position={Position.Top} className="handle handle-target" />
      <Handle type="source" position={Position.Bottom} className="handle handle-source" />
    </div>
  );
}
