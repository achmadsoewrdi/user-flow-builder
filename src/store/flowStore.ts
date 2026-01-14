// src/store/flowStore.ts

import { create } from 'zustand';
import type {  Edge } from '@xyflow/react';
import type { CustomNode } from '@/features/flow/types/flow.types';

interface FlowState {
    nodes: CustomNode[];
    edges: Edge[];
    
    setNodes: (nodes: CustomNode[]) => void;
    addNode: (node: CustomNode) => void;
    updateNode: (nodeId: string, updates: Partial<CustomNode['data']>) => void;
    deleteNode: (nodeId: string) => void;
    
    setEdges: (edges: Edge[]) => void;
    addEdge: (edge: Edge) => void;
    deleteEdge: (edgeId: string) => void;
    
    clearFlow: () => void;
}

export const useFlowStore = create<FlowState>((set) => ({
    nodes: [],
    edges: [],
    
    setNodes: (nodes) => set({ nodes }),
    
    addNode: (node) => set((state) => ({
        nodes: [...state.nodes, node]
    })),
    
    updateNode: (nodeId, updates) => set((state) => ({
        nodes: state.nodes.map((node) =>
            node.id === nodeId
                ? { ...node, data: { ...node.data, ...updates } }
                : node
        )
    })),
    
    deleteNode: (nodeId) => set((state) => ({
        nodes: state.nodes.filter((node) => node.id !== nodeId),
        edges: state.edges.filter(
            (edge) => edge.source !== nodeId && edge.target !== nodeId
        )
    })),
    
    setEdges: (edges) => set({ edges }),
    
    addEdge: (edge) => set((state) => ({
        edges: [...state.edges, edge]
    })),
    
    deleteEdge: (edgeId) => set((state) => ({
        edges: state.edges.filter((edge) => edge.id !== edgeId)
    })),
    
    clearFlow: () => set({ nodes: [], edges: [] }),
}));
