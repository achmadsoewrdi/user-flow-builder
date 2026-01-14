// src/features/flow/components/nodes/StartNode.tsx

import type { NodeData } from './types';
import { Handle, Position } from '@xyflow/react';

interface StartNodeProps {
    data: NodeData;
    selected?: boolean;
}

export const StartNode = ({ data, selected }: StartNodeProps) => {
    return (
        <div className="relative">
            {/* Node body - Oval shape dengan ukuran konsisten */}
            <div 
                className={`w-40 h-20 flex items-center justify-center rounded-full bg-teal-500 border-2 shadow-md text-white text-center transition-all ${
                    selected ? 'border-teal-700 ring-2 ring-teal-300' : 'border-teal-600'
                }`}
                style={{ backgroundColor: data.color || '#14b8a6' }}
            >
                <div className="px-4">
                    <div className="font-semibold text-sm leading-tight">{data.label}</div>
                    {data.description && (
                        <div className="text-xs opacity-90 mt-1 leading-tight">{data.description}</div>
                    )}
                </div>
            </div>
            
            {/* Output handle (bottom) */}
            <Handle
                type="source"
                position={Position.Bottom}
                className="w-3 h-3 bg-teal-600 border-2 border-white"
            />
        </div>
    );
};
