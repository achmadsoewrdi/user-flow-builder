// src/features/flow/components/Sidebar.tsx

import { memo } from 'react';
import { Button } from '@/components/ui/Button';

interface SidebarProps {
    onClearAll?: () => void;
    onExport?: () => void;
}

export const Sidebar = memo(({ onClearAll, onExport }: SidebarProps) => {
    const onDragStart = (event: React.DragEvent, nodeType: string) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.effectAllowed = 'move';
    };

    return (
        <aside className="p-4">
            {/* Floating Container dengan shadow & rounded corners */}
            <div className="w-64 bg-white rounded-2xl shadow-xl border border-slate-200 flex flex-col overflow-hidden">
                {/* Header */}
                <div className="p-4 border-b border-slate-200">
                    <h2 className="text-lg font-bold text-slate-900">Flow Builder</h2>
                    <p className="text-xs text-slate-500 mt-1">Drag nodes to canvas</p>
                </div>

                {/* Node Types */}
                <div className="flex-1 p-4 overflow-y-auto max-h-[calc(100vh-280px)]">
                    <h3 className="text-sm font-semibold text-slate-700 mb-3">Node Types</h3>
                    
                    <div className="space-y-2">
                        {/* Start Node */}
                        <div
                            draggable
                            onDragStart={(e) => onDragStart(e, 'start')}
                            className="flex items-center gap-3 p-3 bg-teal-50 border-2 border-teal-200 rounded-lg cursor-move hover:bg-teal-100 hover:border-teal-300 transition-colors"
                        >
                            <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-white text-xs font-bold">
                                S
                            </div>
                            <div className="flex-1">
                                <div className="font-semibold text-sm text-slate-900">Start</div>
                                <div className="text-xs text-slate-600">Entry point</div>
                            </div>
                        </div>

                        {/* Process Node */}
                        <div
                            draggable
                            onDragStart={(e) => onDragStart(e, 'process')}
                            className="flex items-center gap-3 p-3 bg-slate-50 border-2 border-slate-200 rounded-lg cursor-move hover:bg-slate-100 hover:border-slate-300 transition-colors"
                        >
                            <div className="w-10 h-10 rounded bg-slate-400 flex items-center justify-center text-white text-xs font-bold">
                                P
                            </div>
                            <div className="flex-1">
                                <div className="font-semibold text-sm text-slate-900">Process</div>
                                <div className="text-xs text-slate-600">Action step</div>
                            </div>
                        </div>

                        {/* Decision Node */}
                        <div
                            draggable
                            onDragStart={(e) => onDragStart(e, 'decision')}
                            className="flex items-center gap-3 p-3 bg-orange-50 border-2 border-orange-200 rounded-lg cursor-move hover:bg-orange-100 hover:border-orange-300 transition-colors"
                        >
                            <div className="w-10 h-10 rotate-45 bg-orange-500 flex items-center justify-center">
                                <span className="-rotate-45 text-white text-xs font-bold">D</span>
                            </div>
                            <div className="flex-1">
                                <div className="font-semibold text-sm text-slate-900">Decision</div>
                                <div className="text-xs text-slate-600">Branch logic</div>
                            </div>
                        </div>

                        {/* End Node */}
                        <div
                            draggable
                            onDragStart={(e) => onDragStart(e, 'end')}
                            className="flex items-center gap-3 p-3 bg-slate-50 border-2 border-slate-200 rounded-lg cursor-move hover:bg-slate-100 hover:border-slate-300 transition-colors"
                        >
                            <div className="w-10 h-10 rounded-full bg-slate-500 flex items-center justify-center text-white text-xs font-bold">
                                E
                            </div>
                            <div className="flex-1">
                                <div className="font-semibold text-sm text-slate-900">End</div>
                                <div className="text-xs text-slate-600">Exit point</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="p-4 border-t border-slate-200 space-y-2">
                    <Button
                        variant="outline"
                        onClick={onExport}
                        className="w-full justify-center"
                    >
                        📥 Export Flow
                    </Button>
                    
                    <Button
                        variant="ghost"
                        onClick={onClearAll}
                        className="w-full justify-center text-red-600 hover:bg-red-50 hover:text-red-700"
                    >
                        🗑️ Clear All
                    </Button>
                </div>
            </div>
        </aside>
    );
});

Sidebar.displayName = 'Sidebar';
