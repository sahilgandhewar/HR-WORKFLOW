import type { EndNodeData } from '../../types/workflow';

interface Props {
  data: EndNodeData;
  onChange: (data: Partial<EndNodeData>) => void;
}

export function EndNodeForm({ data, onChange }: Props) {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label" htmlFor="end-message">End Message</label>
        <textarea
          id="end-message"
          className="form-input form-textarea"
          value={data.endMessage}
          onChange={(e) => onChange({ endMessage: e.target.value })}
          placeholder="e.g., Onboarding completed successfully!"
          rows={3}
        />
      </div>
      <div className="form-group">
        <label className="form-toggle-label">
          <span className="form-label">Show Summary</span>
          <div className="toggle-wrapper">
            <input
              type="checkbox"
              className="toggle-input"
              checked={data.showSummary}
              onChange={(e) => onChange({ showSummary: e.target.checked })}
            />
            <div className="toggle-track">
              <div className="toggle-thumb" />
            </div>
          </div>
        </label>
      </div>
    </div>
  );
}
