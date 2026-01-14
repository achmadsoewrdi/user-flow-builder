// src/features/flow/components/nodes/DecisionNode.tsx

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { NodeData } from '@/features/flow/types/flow.types';

export const DecisionNode = memo(
    ({ data, selected }: NodeProps & { data: NodeData }) => {
        return (
            <div className="relative w-40 h-40 flex items-center justify-center">
                {/* Top Handle - POSITIONED TEPAT DI ATAS */}
                <Handle
                    type="target"
                    position={Position.Top}
                    id="top"
                    className="w-3 h-3 bg-orange-600 border-2 z-10 border-white"
                    style={{
                        top: '-8px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                    }}
                />
                
                {/* Diamond Shape dengan CSS clipPath */}
                <div 
                    className={`absolute flex items-center justify-center text-white font-semibold text-center border-2 transition-all pointer-events-none ${
                        selected 
                            ? 'border-orange-700 ring-2 ring-orange-300' 
                            : 'border-orange-600'
                    }`}
                    style={{ 
                        backgroundColor: data.color || '#f97316',
                        clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                        width: '175px',
                        height: '175px',
                    }}
                >
                    <div className="text-sm leading-tight px-4">
                        {data.label}
                        {data.description && (
                            <div className="text-xs opacity-90 mt-2">
                                {data.description}
                            </div>
                        )}
                    </div>
                </div>
                
                {/* Bottom Handle - POSITIONED TEPAT DI BAWAH */}
                <Handle
                    type="source"
                    position={Position.Bottom}
                    id="bottom"
                    className="w-3 h-3 bg-orange-600 border-2 z-40 border-white"
                    style={{
                        bottom: '-8px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                    }}
                />
                
                {/* Left Handle - POSITIONED TEPAT DI KIRI */}
                <Handle
                    type="source"
                    position={Position.Left}
                    id="left"
                    className="w-3 h-3 bg-orange-600 border-2 z-30 border-white"
                    style={{
                        left: '-8px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                    }}
                />
                
                {/* Right Handle - POSITIONED TEPAT DI KANAN */}
                <Handle
                    type="source"
                    position={Position.Right}
                    id="right"
                    className="w-3 h-3 bg-orange-600 border-2 z-20 border-white"
                    style={{
                        right: '-8px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                    }}
                />
            </div>
        );
    }
);

DecisionNode.displayName = 'DecisionNode';
