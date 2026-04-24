import { Play, ClipboardList, ShieldCheck, Zap, Flag } from 'lucide-react';
import type { WorkflowNodeType } from '../../types/workflow';
import './NodePalette.css';

interface NodeTypeConfig {
  type: WorkflowNodeType;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const NODE_CONFIGS: NodeTypeConfig[] = [
  {
    type: 'start',
    label: 'Start',
    description: 'Workflow entry point',
    icon: <Play size={18} />,
    color: '#10b981',
  },
  {
    type: 'task',
    label: 'Task',
    description: 'Human task step',
    icon: <ClipboardList size={18} />,
    color: '#3b82f6',
  },
  {
    type: 'approval',
    label: 'Approval',
    description: 'Manager approval step',
    icon: <ShieldCheck size={18} />,
    color: '#f59e0b',
  },
  {
    type: 'automated',
    label: 'Automated',
    description: 'System-triggered action',
    icon: <Zap size={18} />,
    color: '#8b5cf6',
  },
  {
    type: 'end',
    label: 'End',
    description: 'Workflow completion',
    icon: <Flag size={18} />,
    color: '#ef4444',
  },
];

export function NodePalette() {
  const onDragStart = (event: React.DragEvent, nodeType: WorkflowNodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="node-palette">
      <div className="palette-header">
        <h2 className="palette-title">Nodes</h2>
        <p className="palette-hint">Drag to canvas</p>
      </div>
      <div className="palette-list">
        {NODE_CONFIGS.map((config) => (
          <div
            key={config.type}
            className="palette-item"
            draggable
            onDragStart={(e) => onDragStart(e, config.type)}
          >
            <div
              className="palette-item-icon"
              style={{ background: config.color }}
            >
              {config.icon}
            </div>
            <div className="palette-item-info">
              <span className="palette-item-label">{config.label}</span>
              <span className="palette-item-desc">{config.description}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
