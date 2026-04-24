import { useState } from 'react';
import { X, Play, CheckCircle, AlertTriangle, XCircle, Loader2, ChevronDown } from 'lucide-react';
import { useWorkflow } from '../../hooks/useWorkflow';
import { simulateWorkflow } from '../../api/mockApi';
import { validateWorkflow } from '../../utils/validation';
import type { SimulationResult, ValidationError } from '../../types/workflow';
import './SandboxPanel.css';

interface SandboxPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SandboxPanel({ isOpen, onClose }: SandboxPanelProps) {
  const { nodes, edges } = useWorkflow();
  const [simResult, setSimResult] = useState<SimulationResult | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'simulation' | 'validation'>('simulation');

  if (!isOpen) return null;

  const handleSimulate = async () => {
    setLoading(true);
    setSimResult(null);

    // Run validation first
    const errors = validateWorkflow(nodes, edges);
    setValidationErrors(errors);

    // Then simulate
    const result = await simulateWorkflow(nodes, edges);
    setSimResult(result);
    setLoading(false);
  };

  const handleValidate = () => {
    const errors = validateWorkflow(nodes, edges);
    setValidationErrors(errors);
    setActiveTab('validation');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle size={16} className="status-icon status-success" />;
      case 'warning': return <AlertTriangle size={16} className="status-icon status-warning" />;
      case 'error': return <XCircle size={16} className="status-icon status-error" />;
      default: return <ChevronDown size={16} className="status-icon status-skipped" />;
    }
  };

  return (
    <div className="sandbox-overlay" onClick={onClose}>
      <div className="sandbox-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sandbox-header">
          <h2 className="sandbox-title">Workflow Sandbox</h2>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="sandbox-tabs">
          <button
            className={`sandbox-tab ${activeTab === 'simulation' ? 'active' : ''}`}
            onClick={() => setActiveTab('simulation')}
          >
            Simulation
          </button>
          <button
            className={`sandbox-tab ${activeTab === 'validation' ? 'active' : ''}`}
            onClick={() => { handleValidate(); }}
          >
            Validation
            {validationErrors.length > 0 && (
              <span className="tab-badge">{validationErrors.length}</span>
            )}
          </button>
        </div>

        <div className="sandbox-body">
          {activeTab === 'simulation' && (
            <>
              <div className="sandbox-actions">
                <button
                  className="sandbox-run-btn"
                  onClick={handleSimulate}
                  disabled={loading || nodes.length === 0}
                >
                  {loading ? (
                    <><Loader2 size={16} className="spin" /> Running...</>
                  ) : (
                    <><Play size={16} /> Run Simulation</>
                  )}
                </button>
                {nodes.length === 0 && (
                  <p className="sandbox-hint">Add nodes to the canvas first.</p>
                )}
              </div>

              {simResult && (
                <div className="sandbox-results">
                  <div className={`sandbox-status-bar ${simResult.success ? 'success' : 'failed'}`}>
                    {simResult.success ? (
                      <><CheckCircle size={16} /> Simulation completed successfully</>
                    ) : (
                      <><AlertTriangle size={16} /> Simulation completed with issues</>
                    )}
                  </div>

                  {simResult.errors.length > 0 && (
                    <div className="sandbox-errors">
                      {simResult.errors.map((err, i) => (
                        <div className="sandbox-error-item" key={i}>
                          <XCircle size={14} />
                          <span>{err}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="sandbox-timeline">
                    <h3 className="timeline-title">Execution Timeline</h3>
                    {simResult.steps.map((step, i) => (
                      <div className="timeline-step" key={i}>
                        <div className="timeline-line">
                          <div className="timeline-dot-wrapper">
                            {getStatusIcon(step.status)}
                          </div>
                          {i < simResult.steps.length - 1 && <div className="timeline-connector" />}
                        </div>
                        <div className="timeline-content">
                          <div className="timeline-step-header">
                            <span className="timeline-step-title">{step.nodeTitle}</span>
                            <span className={`timeline-step-badge badge-${step.nodeType}`}>
                              {step.nodeType}
                            </span>
                          </div>
                          <p className="timeline-step-message">{step.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'validation' && (
            <div className="sandbox-validation">
              {validationErrors.length === 0 ? (
                <div className="validation-success">
                  <CheckCircle size={32} />
                  <h3>All Checks Passed</h3>
                  <p>Your workflow structure is valid.</p>
                </div>
              ) : (
                <div className="validation-list">
                  {validationErrors.map((err, i) => (
                    <div className={`validation-item severity-${err.severity}`} key={i}>
                      {err.severity === 'error' ? (
                        <XCircle size={16} />
                      ) : (
                        <AlertTriangle size={16} />
                      )}
                      <span>{err.message}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
