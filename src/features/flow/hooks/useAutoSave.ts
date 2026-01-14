// src/features/flow/hooks/useAutoSave.ts

import { useEffect } from 'react';
import { useFlowStore } from '@/store/flowStore';
import { saveFlowData } from '@/utils/localStorage';
import { APP_CONFIG } from '@/utils/constants';

/**
 * Custom hook untuk auto-save flow ke localStorage
 * Akan save setiap X detik setelah ada perubahan (debounced)
 */

export const useAutoSave = () => {
    const nodes = useFlowStore((state) => state.nodes);
    const edges = useFlowStore((state) => state.edges);
    
    useEffect(() => {
        // Setup timer untuk debounce
        const timer = setTimeout(() => {
            // Hanya save jika ada data
            if (nodes.length > 0 || edges.length > 0) {
                saveFlowData({ nodes, edges });
                console.log('✅ Auto-saved flow to localStorage');
            }
        }, APP_CONFIG.AUTO_SAVE_INTERVAL);
        
        // Cleanup: Clear timer saat deps berubah atau unmount
        return () => clearTimeout(timer);
    }, [nodes, edges]);
};
