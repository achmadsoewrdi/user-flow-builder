// src/features/flow/components/FlowCanvas.tsx

import { useCallback, useRef } from 'react';
import type { DragEvent } from 'react';
import { 
    ReactFlow, 
    Background, 
    Controls, 
    MiniMap,
    useReactFlow,
} from '@xyflow/react';
import type { Node, NodeTypes } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useFlowState } from '../hooks/useFlowState';
import { generateId } from '@/utils/helpers';
import { NODE_TYPES } from '@/utils/constants';
import { StartNode } from './nodes/StartNode';
import { ProcessNode } from './nodes/ProcessNode';
import { DecisionNode } from './nodes/DecisionNode';
import { EndNode } from './nodes/EndNode';
import type { CustomNode, NodeType } from '@/features/flow/types/flow.types';

// Register custom node components
const nodeTypes: NodeTypes = {
    [NODE_TYPES.START]: StartNode,
    [NODE_TYPES.PROCESS]: ProcessNode,
    [NODE_TYPES.DECISION]: DecisionNode,
    [NODE_TYPES.END]: EndNode,
};

// MiniMap node colors
const nodeColor = (node: Node) => {
    switch (node.type) {
        case NODE_TYPES.START: return '#14b8a6';
        case NODE_TYPES.PROCESS: return '#cbd5e1';
        case NODE_TYPES.DECISION: return '#f97316';
        case NODE_TYPES.END: return '#64748b';
        default: return '#e2e8f0';
    }
};

export const FlowCanvas = () => {
    const reactFlowWrapper = useRef<HTMLDivElement>(null);
    const { screenToFlowPosition } = useReactFlow();
    
    const { 
        nodes, 
        edges, 
        onNodesChange, 
        onEdgesChange, 
        onConnect,
        addNode,
    } = useFlowState();

    // Drop handler - Add new node
    const onDrop = useCallback(
        (event: DragEvent) => {
            event.preventDefault();

            const type = event.dataTransfer.getData('application/reactflow');
            
            if (!type || !reactFlowWrapper.current) return;

            const position = screenToFlowPosition({
                x: event.clientX,
                y: event.clientY,
            });

            // Default labels & colors per type
            const defaultLabels: Record<string, string> = {
                [NODE_TYPES.START]: 'Start',
                [NODE_TYPES.PROCESS]: 'Process',
                [NODE_TYPES.DECISION]: 'Decision?',
                [NODE_TYPES.END]: 'End',
            };

            const defaultColors: Record<string, string> = {
                [NODE_TYPES.START]: '#14b8a6',
                [NODE_TYPES.PROCESS]: '#cbd5e1',
                [NODE_TYPES.DECISION]: '#f97316',
                [NODE_TYPES.END]: '#64748b',
            };

            // ✅ SOLUSI PRAGMATIS: Type assertion
            // Cast string → NodeType, lalu wrap ke CustomNode
            const newNode: CustomNode = {
                id: generateId(),
                type: type as NodeType,  // ← Fix Error 1
                position,
                data: { 
                    label: defaultLabels[type] || 'Node',
                    description: '',
                    color: defaultColors[type] || '#cbd5e1',
                },
            } as CustomNode;  // ← Fix Error 2

            addNode(newNode);
        },
        [screenToFlowPosition, addNode]
    );

    const onDragOver = useCallback((event: DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <div ref={reactFlowWrapper} className="w-full h-full">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                nodeTypes={nodeTypes}
                fitView
                minZoom={0.2}
                maxZoom={2}
                defaultViewport={{ x: 0, y: 0, zoom: 1 }}
                deleteKeyCode="Backspace"
                multiSelectionKeyCode="Shift"
            >
                <Background 
                    gap={16} 
                    size={1}
                    color="#94a3b8"
                />
                
                <Controls 
                    showInteractive={false}
                    className="bg-white border border-slate-200 rounded-lg shadow-lg"
                />
                
                <MiniMap 
                    nodeColor={nodeColor}
                    className="bg-white border border-slate-200 rounded-lg shadow-lg"
                    maskColor="rgb(240, 240, 240, 0.6)"
                />
            </ReactFlow>
        </div>
    );
};
