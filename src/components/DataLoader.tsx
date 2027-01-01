'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/store';

export default function DataLoader() {
    const path = usePathname();
    const loadAllData = useAppStore((s) => s.loadAllData);
    const clearData = useAppStore((s) => s.clearData);
    useEffect(() => {
        if (path === '/admin' || path.startsWith('/admin/')) void loadAllData('admin');
        else if (path === '/portal' || path.startsWith('/portal/')) void loadAllData('client');
        else clearData();
    }, [path, loadAllData, clearData]);
    return null;
}
