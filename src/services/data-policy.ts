/** Only explicit build-time demo mode is currently supported. Backend keys
 * are not evidence of user/tenant authentication or verified billing. */
export type DataMode = 'demo' | 'unavailable';
export type DemoScope = 'client' | 'admin';
export const DEMO_CLIENT_ID = 'client-001';
export const DEMO_ADMIN_ID = 'admin-001';

export function resolveMode(demoFlag: unknown): DataMode {
    return demoFlag === 'true' ? 'demo' : 'unavailable';
}
export const dataMode = resolveMode(process.env.NEXT_PUBLIC_PROJECTHUB_DEMO_MODE);
export const isDemo = dataMode === 'demo';

export type DataResult<T> =
    | { provenance: 'demo'; data: T }
    | { provenance: 'unavailable'; data: null; reason: string };

export function readDemo<T>(mode: DataMode, producer: () => T): DataResult<T> {
    if (mode !== 'demo') return { provenance: 'unavailable', data: null, reason: 'Live tenant authorization is not configured.' };
    try {
        return { provenance: 'demo', data: structuredClone(producer()) };
    } catch {
        return { provenance: 'unavailable', data: null, reason: 'Demo data could not be loaded.' };
    }
}

export function scopeProjects<T extends { clientId: string }>(rows: T[], scope: DemoScope): T[] {
    if (scope === 'admin') return rows;
    if (scope === 'client') return rows.filter(row => row.clientId === DEMO_CLIENT_ID);
    return [];
}

export function projectAccessible(projects: { id: string; clientId: string }[], projectId: string, scope: DemoScope): boolean {
    return scopeProjects(projects, scope).some(project => project.id === projectId);
}

export function scopeMessages<T extends { projectId: string }>(rows: T[], projects: { id: string; clientId: string }[], projectId: string, scope: DemoScope): T[] {
    if (!projectAccessible(projects, projectId, scope)) return [];
    return rows.filter(row => row.projectId === projectId);
}

export function demoSenderAllowed(scope: DemoScope, senderId: string, senderRole: string): boolean {
    return (scope === 'admin' && senderRole === scope && senderId === DEMO_ADMIN_ID)
        || (scope === 'client' && senderRole === scope && senderId === DEMO_CLIENT_ID);
}
