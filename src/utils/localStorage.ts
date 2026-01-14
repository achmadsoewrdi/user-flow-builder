import { STORAGE_KEYS } from './constants';

export const saveToLocalStorage = (key: string, data: unknown): void => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Failed to save to localStorage:', error);
    }
};


export const getFromLocalStorage = (key:string): unknown =>{
    try{
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    }catch(error){
        console.error('Failed to get from localStorage:', error);
        return null;
    }
}

export const saveFlowData = (data:unknown):void=>{
    saveToLocalStorage(STORAGE_KEYS.FLOW_DATA, {
        ...(data as object),
        updatedAt: new Date().toISOString(),
    });
}

export const loadFlowData = (): unknown => {
    return getFromLocalStorage(STORAGE_KEYS.FLOW_DATA);
};