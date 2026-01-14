// src/features/flow/types/flow.types.ts

import type { Node, Edge } from '@xyflow/react';

// ===== NODE TYPES =====
export type NodeType = 'start' | 'process' | 'decision' | 'end';  // ← FIX: decision bukan decission

// ===== NODE POSITION =====
export interface NodePosition {
    x: number;
    y: number;
}

// ===== NODE DATA ===== 
// ✅ EXTRACT & EXPORT NodeData interface
export interface NodeData extends Record<string, unknown> {
    label: string;
    description?: string;
    color: string;
}

// ===== CUSTOM NODE =====
export interface CustomNode extends Node {
    data: NodeData;  // ← Sekarang pakai NodeData yang di-export
    type: NodeType;
}

// ===== CUSTOM EDGE =====
export type CustomEdge = Edge;

// ===== FLOW DATA =====
export interface FlowData {
    nodes: CustomNode[];
    edges: CustomEdge[];
    title: string;        // ← FIX: title bukan tittle
    createdAt: string;    // ← FIX: createdAt bukan ceatedAt
    updatedAt: string;
}


