// src/features/flow/hooks/useFlowState.ts

import { useCallback } from 'react';
import { 
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    type Connection,
    type NodeChange,
    type EdgeChange 
} from '@xyflow/react';
import { useFlowStore } from '@/store/flowStore';
import type { CustomNode } from '@/features/flow/types/flow.types';

export const useFlowState = () => {
    const nodes = useFlowStore((state) => state.nodes);
    const edges = useFlowStore((state) => state.edges);
    const setNodes = useFlowStore((state) => state.setNodes);
    const setEdges = useFlowStore((state) => state.setEdges);
    const addNode = useFlowStore((state) => state.addNode);  // ← ADD THIS LINE
    
    const onNodesChange = useCallback(
        (changes: NodeChange[]) => {
            const updatedNodes = applyNodeChanges(changes, nodes);
            setNodes(updatedNodes as CustomNode[]);
        },
        [nodes, setNodes]
    );
    
    const onEdgesChange = useCallback(
        (changes: EdgeChange[]) => {
            const updatedEdges = applyEdgeChanges(changes, edges);
            setEdges(updatedEdges);
        },
        [edges, setEdges]
    );
    
    const onConnect = useCallback(
        (connection: Connection) => {
            const newEdges = addEdge(connection, edges);
            setEdges(newEdges);
        },
        [edges, setEdges]
    );
    
    return {
        nodes,
        edges,
        onNodesChange,
        onEdgesChange,
        onConnect,
        addNode,  // ← ADD THIS LINE
    };
};
