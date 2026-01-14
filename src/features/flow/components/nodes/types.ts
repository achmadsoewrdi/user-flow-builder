// src/features/flow/components/nodes/types.ts

import type { Node } from '@xyflow/react';

// Define data structure - extend Record untuk satisfy constraint
export interface NodeData extends Record<string, unknown> {
    label: string;
    description?: string;
    color?: string;
}

// Custom node type (extends Node)
export type CustomNodeType = Node<NodeData>;

// Props untuk node component
export interface CustomNodeProps {
    data: NodeData;
    id?: string;
    selected?: boolean;
}
