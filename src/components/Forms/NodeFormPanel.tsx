import { useWorkflow } from '../../hooks/useWorkflow';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedStepNodeForm } from './AutomatedStepNodeForm';
import { EndNodeForm } from './EndNodeForm';
import { Settings, X, Trash2 } from 'lucide-react';
import type { WorkflowNodeData } from '../../types/workflow';
import './Forms.css';

export function NodeFormPanel() {
  const { nodes, selectedNodeId, updateNodeData, deleteNode, selectNode } = useWorkflow();

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <div className="form-panel form-panel-empty">
        <div className="form-panel-placeholder">
          <Settings size={40} strokeWidth={1} />
          <h3>Node Properties</h3>
          <p>Select a node on the canvas to edit its configuration.</p>
        </div>
      </div>
    );
  }

  const data = selectedNode.data as WorkflowNodeData;

  const handleChange = (partial: Partial<WorkflowNodeData>) => {
    updateNodeData(selectedNode.id, partial);
  };

  const handleDelete = () => {
    deleteNode(selectedNode.id);
  };

  const renderForm = () => {
    switch (data.type) {
      case 'start':
        return <StartNodeForm data={data} onChange={handleChange} />;
      case 'task':
        return <TaskNodeForm data={data} onChange={handleChange} />;
      case 'approval':
        return <ApprovalNodeForm data={data} onChange={handleChange} />;
      case 'automated':
        return <AutomatedStepNodeForm data={data} onChange={handleChange} />;
      case 'end':
        return <EndNodeForm data={data} onChange={handleChange} />;
      default:
        return <p>Unknown node type.</p>;
    }
  };

  const getNodeTypeLabel = () => {
    switch (data.type) {
      case 'start': return 'Start Node';
      case 'task': return 'Task Node';
      case 'approval': return 'Approval Node';
      case 'automated': return 'Automated Step';
      case 'end': return 'End Node';
    }
  };

  return (
    <div className="form-panel">
      <div className="form-panel-header">
        <div className="form-panel-title">
          <span className={`form-panel-badge badge-${data.type}`}>{getNodeTypeLabel()}</span>
        </div>
        <div className="form-panel-actions">
          <button className="btn-icon btn-danger" onClick={handleDelete} title="Delete node">
            <Trash2 size={16} />
          </button>
          <button className="btn-icon" onClick={() => selectNode(null)} title="Close panel">
            <X size={16} />
          </button>
        </div>
      </div>
      <div className="form-panel-body">
        {renderForm()}
      </div>
    </div>
  );
}
