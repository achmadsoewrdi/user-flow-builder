// src/utils/constants.ts
// untuk menyimpan konstanta yang digunakan di seluruh aplikasi

// ===== NODE TYPES =====
// Node types yang ada di user flow
export const NODE_TYPES = {
    START: 'start',
    PROCESS: 'process',
    DECISION: 'decision',      // ← FIXED: decision bukan decission
    END: 'end',
} as const;

// ===== STORAGE KEYS =====
// Keys untuk localStorage saat save/load
export const STORAGE_KEYS = {
    FLOW_DATA: 'userflow-data',
    UI_STATE: 'ui-state',
} as const;

// ===== APP CONFIG =====
// Configuration tetap untuk app
export const APP_CONFIG = {
    AUTO_SAVE_INTERVAL: 50000, // dalam milidetik (50 detik)
    MAX_NODES: 100,
    MAX_EDGES: 500,
    CANVAS_WIDTH: 1200,
    CANVAS_HEIGHT: 800,
} as const;

// ===== COLOR PALETTE (untuk styling nanti) =====
// Default colors yang user bisa pilih (Priority 3)
export const COLOR_PALETTE = {
    START: ['#2184a4', '#10B981', '#8B5CF6', '#F59E0B'],
    PROCESS: ['#3B82F6', '#06B6D4', '#EC4899', '#6366F1'],
    DECISION: ['#F97316', '#EF4444', '#DC2626', '#EA580C'],  // ← FIXED
    END: ['#6B7280', '#4B5563', '#1F2937', '#000000'],
} as const;

// ===== APP COLORS (Untuk UI, bukan node) =====
// Warna untuk tombol, background, dll (Priority 3)
export const APP_COLORS = {
    PRIMARY: '#2184a4',
    SECONDARY: '#e5e7eb',
    DANGER: '#ef4444',
    SUCCESS: '#10B981',
    WARNING: '#F59E0B',
} as const;
