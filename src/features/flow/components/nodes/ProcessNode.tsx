// src/features/flow/components/nodes/ProcessNode.tsx

import type { NodeData } from './types';
import { Handle, Position } from '@xyflow/react';

interface ProcessNodeProps {
    data: NodeData;
    selected?: boolean;
}

export const ProcessNode = ({ data, selected }: ProcessNodeProps) => {
    return (
        <div className="relative">
            {/* Input handle (top) */}
            <Handle
                type="target"
                position={Position.Top}
                className="w-3 h-3 bg-slate-400 border-2 border-white"
            />
            
            {/* Node body - Rectangle dengan ukuran konsisten */}
            <div 
                className={`w-40 h-20 flex flex-col items-center justify-center rounded-md bg-white border-2 shadow-md text-slate-900 transition-all ${
                    selected ? 'border-slate-500 ring-2 ring-slate-300' : 'border-slate-300'
                }`}
                style={{ 
                    backgroundColor: data.color ? `${data.color}20` : '#ffffff',
                    borderColor: data.color || '#cbd5e1'
                }}
            >
                <div className="px-4 text-center">
                    <div className="font-semibold text-sm leading-tight">{data.label}</div>
                    {data.description && (
                        <div className="text-xs text-slate-600 mt-1 leading-tight">{data.description}</div>
                    )}
                </div>
            </div>
            
            {/* Output handle (bottom) */}
            <Handle
                type="source"
                position={Position.Bottom}
                className="w-3 h-3 bg-slate-400 border-2 border-white"
            />
        </div>
    );
};
