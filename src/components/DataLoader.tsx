'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/store';

export default function DataLoader() {
    const loadAllData = useAppStore((s) => s.loadAllData);
    const isDataLoaded = useAppStore((s) => s.isDataLoaded);

    useEffect(() => {
        if (!isDataLoaded) {
            loadAllData();
        }
    }, [loadAllData, isDataLoaded]);

    return null; // invisible component
}
