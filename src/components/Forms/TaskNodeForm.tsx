import type { TaskNodeData } from '../../types/workflow';
import { KeyValueEditor } from './KeyValueEditor';

interface Props {
  data: TaskNodeData;
  onChange: (data: Partial<TaskNodeData>) => void;
}

export function TaskNodeForm({ data, onChange }: Props) {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label" htmlFor="task-title">Title *</label>
        <input
          id="task-title"
          className="form-input"
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g., Collect Documents"
        />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="task-description">Description</label>
        <textarea
          id="task-description"
          className="form-input form-textarea"
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="Describe the task..."
          rows={3}
        />
      </div>
      <div className="form-row">
        <div className="form-group form-group-half">
          <label className="form-label" htmlFor="task-assignee">Assignee</label>
          <input
            id="task-assignee"
            className="form-input"
            type="text"
            value={data.assignee}
            onChange={(e) => onChange({ assignee: e.target.value })}
            placeholder="e.g., John Doe"
          />
        </div>
        <div className="form-group form-group-half">
          <label className="form-label" htmlFor="task-due-date">Due Date</label>
          <input
            id="task-due-date"
            className="form-input"
            type="date"
            value={data.dueDate}
            onChange={(e) => onChange({ dueDate: e.target.value })}
          />
        </div>
      </div>
      <KeyValueEditor
        label="Custom Fields"
        pairs={data.customFields || []}
        onChange={(customFields) => onChange({ customFields })}
      />
    </div>
  );
}
