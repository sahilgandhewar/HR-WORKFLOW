import { useState } from 'react';
import { CheckCircle, AlertTriangle, Download, Upload, Play, Workflow } from 'lucide-react';
import { useWorkflow } from '../../hooks/useWorkflow';
import { validateWorkflow } from '../../utils/validation';
import { downloadWorkflowJson, importWorkflowJson } from '../../utils/serialization';
import type { ValidationError } from '../../types/workflow';
import './Toolbar.css';

interface ToolbarProps {
  onOpenSandbox: () => void;
}

export function Toolbar({ onOpenSandbox }: ToolbarProps) {
  const { nodes, edges, importWorkflow } = useWorkflow();
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const [showValidation, setShowValidation] = useState(false);

  const handleValidate = () => {
    const errors = validateWorkflow(nodes, edges);
    setValidationErrors(errors);
    setShowValidation(true);
    setTimeout(() => setShowValidation(false), 5000);
  };

  const handleExport = () => {
    downloadWorkflowJson(nodes, edges);
  };

  const handleImport = async () => {
    try {
      const { nodes: importedNodes, edges: importedEdges } = await importWorkflowJson();
      importWorkflow(importedNodes, importedEdges);
    } catch (err) {
      console.error('Import failed:', err);
    }
  };

  const errorCount = validationErrors.filter((e) => e.severity === 'error').length;
  const warningCount = validationErrors.filter((e) => e.severity === 'warning').length;

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <div className="toolbar-brand">
          <Workflow size={22} className="toolbar-logo" />
          <span className="toolbar-title">HR Workflow Designer</span>
        </div>
      </div>

      <div className="toolbar-center">
        {showValidation && (
          <div className={`toolbar-validation ${errorCount > 0 ? 'has-errors' : warningCount > 0 ? 'has-warnings' : 'all-good'}`}>
            {errorCount > 0 ? (
              <><AlertTriangle size={14} /> {errorCount} error{errorCount > 1 ? 's' : ''}{warningCount > 0 ? `, ${warningCount} warning${warningCount > 1 ? 's' : ''}` : ''}</>
            ) : warningCount > 0 ? (
              <><AlertTriangle size={14} /> {warningCount} warning{warningCount > 1 ? 's' : ''}</>
            ) : (
              <><CheckCircle size={14} /> Workflow is valid!</>
            )}
          </div>
        )}
      </div>

      <div className="toolbar-right">
        <button className="toolbar-btn" onClick={handleImport} title="Import workflow">
          <Upload size={16} />
          <span>Import</span>
        </button>
        <button className="toolbar-btn" onClick={handleExport} title="Export workflow">
          <Download size={16} />
          <span>Export</span>
        </button>
        <button className="toolbar-btn toolbar-btn-outline" onClick={handleValidate} title="Validate workflow">
          <CheckCircle size={16} />
          <span>Validate</span>
        </button>
        <button className="toolbar-btn toolbar-btn-primary" onClick={onOpenSandbox} title="Simulate workflow">
          <Play size={16} />
          <span>Simulate</span>
        </button>
      </div>
    </div>
  );
}
