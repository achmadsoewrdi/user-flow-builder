// src/App.tsx

import { ReactFlowProvider } from '@xyflow/react';
import { FlowCanvas } from '@/features/flow/components/FlowCanvas';
import { Sidebar } from '@/features/flow/components/Sidebar';

function App() {
  return (
    <ReactFlowProvider>
      <div className="flex w-screen h-screen bg-slate-50">
        {/* Sidebar - kiri */}
        <Sidebar />
        
        {/* Canvas - kanan (flex-1 = ambil sisa space) */}
        <div className="flex-1">
          <FlowCanvas />
        </div>
      </div>
    </ReactFlowProvider>
  );
}

export default App;
