import type { StartNodeData } from '../../types/workflow';
import { KeyValueEditor } from './KeyValueEditor';

interface Props {
  data: StartNodeData;
  onChange: (data: Partial<StartNodeData>) => void;
}

export function StartNodeForm({ data, onChange }: Props) {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label" htmlFor="start-title">Title</label>
        <input
          id="start-title"
          className="form-input"
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g., Begin Onboarding"
        />
      </div>
      <KeyValueEditor
        label="Metadata"
        pairs={data.metadata || []}
        onChange={(metadata) => onChange({ metadata })}
      />
    </div>
  );
}
