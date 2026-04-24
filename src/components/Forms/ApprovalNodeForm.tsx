import type { ApprovalNodeData } from '../../types/workflow';

interface Props {
  data: ApprovalNodeData;
  onChange: (data: Partial<ApprovalNodeData>) => void;
}

const APPROVER_ROLES = ['Manager', 'HRBP', 'Director', 'VP', 'CTO', 'Custom'];

export function ApprovalNodeForm({ data, onChange }: Props) {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label" htmlFor="approval-title">Title</label>
        <input
          id="approval-title"
          className="form-input"
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g., Manager Approval"
        />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="approval-role">Approver Role</label>
        <select
          id="approval-role"
          className="form-input form-select"
          value={data.approverRole}
          onChange={(e) => onChange({ approverRole: e.target.value })}
        >
          <option value="">Select a role...</option>
          {APPROVER_ROLES.map((role) => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="approval-threshold">Auto-Approve Threshold</label>
        <input
          id="approval-threshold"
          className="form-input"
          type="number"
          min={0}
          value={data.autoApproveThreshold}
          onChange={(e) => onChange({ autoApproveThreshold: Number(e.target.value) })}
          placeholder="0"
        />
        <span className="form-hint">Auto-approve if value is below this threshold</span>
      </div>
    </div>
  );
}
