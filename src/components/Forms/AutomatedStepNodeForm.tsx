import type { AutomatedStepNodeData } from '../../types/workflow';
import { useAutomations } from '../../hooks/useAutomations';

interface Props {
  data: AutomatedStepNodeData;
  onChange: (data: Partial<AutomatedStepNodeData>) => void;
}

export function AutomatedStepNodeForm({ data, onChange }: Props) {
  const { automations, loading } = useAutomations();

  const selectedAction = automations.find((a) => a.id === data.actionId);

  const handleActionChange = (actionId: string) => {
    // Reset params when action changes
    const action = automations.find((a) => a.id === actionId);
    const actionParams: Record<string, string> = {};
    if (action) {
      action.params.forEach((p) => {
        actionParams[p] = data.actionParams?.[p] || '';
      });
    }
    onChange({ actionId, actionParams });
  };

  const handleParamChange = (param: string, value: string) => {
    onChange({
      actionParams: { ...data.actionParams, [param]: value },
    });
  };

  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label" htmlFor="auto-title">Title</label>
        <input
          id="auto-title"
          className="form-input"
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g., Send Welcome Email"
        />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="auto-action">Action</label>
        {loading ? (
          <div className="form-loading">Loading actions...</div>
        ) : (
          <select
            id="auto-action"
            className="form-input form-select"
            value={data.actionId}
            onChange={(e) => handleActionChange(e.target.value)}
          >
            <option value="">Select an action...</option>
            {automations.map((action) => (
              <option key={action.id} value={action.id}>{action.label}</option>
            ))}
          </select>
        )}
      </div>

      {selectedAction && (
        <div className="form-group">
          <label className="form-label">Action Parameters</label>
          <div className="form-params">
            {selectedAction.params.map((param) => (
              <div className="form-group" key={param}>
                <label className="form-label form-label-sm" htmlFor={`param-${param}`}>
                  {param}
                </label>
                <input
                  id={`param-${param}`}
                  className="form-input"
                  type="text"
                  value={data.actionParams?.[param] || ''}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  placeholder={`Enter ${param}...`}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
