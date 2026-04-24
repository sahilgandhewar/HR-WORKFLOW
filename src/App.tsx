import { useState } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { WorkflowProvider } from './context/WorkflowContext';
import { Toolbar } from './components/Toolbar/Toolbar';
import { NodePalette } from './components/Sidebar/NodePalette';
import { WorkflowCanvas } from './components/Canvas/WorkflowCanvas';
import { NodeFormPanel } from './components/Forms/NodeFormPanel';
import { SandboxPanel } from './components/Sandbox/SandboxPanel';
import './App.css';

function App() {
  const [sandboxOpen, setSandboxOpen] = useState(false);

  return (
    <ReactFlowProvider>
      <WorkflowProvider>
        <div className="app-layout">
          <Toolbar onOpenSandbox={() => setSandboxOpen(true)} />
          <div className="app-body">
            <NodePalette />
            <WorkflowCanvas />
            <NodeFormPanel />
          </div>
          <SandboxPanel
            isOpen={sandboxOpen}
            onClose={() => setSandboxOpen(false)}
          />
        </div>
      </WorkflowProvider>
    </ReactFlowProvider>
  );
}

export default App;
