// src/features/flow/components/nodes/EndNode.tsx

import type { NodeData } from './types';
import { Handle, Position } from '@xyflow/react';

interface EndNodeProps {
    data: NodeData;
    selected?: boolean;
}

export const EndNode = ({ data, selected }: EndNodeProps) => {
    return (
        <div className="relative">
            {/* Input handle (top) */}
            <Handle
                type="target"
                position={Position.Top}
                className="w-3 h-3 bg-slate-400 border-2 border-white"
            />
            
            {/* Node body - Circle dengan ukuran konsisten */}
            <div 
                className={`w-32 h-32 rounded-full bg-slate-500 border-2 shadow-md flex items-center justify-center text-white text-center transition-all ${
                    selected ? 'border-slate-700 ring-2 ring-slate-300' : 'border-slate-600'
                }`}
                style={{ backgroundColor: data.color || '#64748b' }}
            >
                <div className="px-3">
                    <div className="font-semibold text-sm leading-tight">{data.label}</div>
                    {data.description && (
                        <div className="text-xs opacity-90 mt-1 leading-tight">{data.description}</div>
                    )}
                </div>
            </div>
        </div>
    );
};
