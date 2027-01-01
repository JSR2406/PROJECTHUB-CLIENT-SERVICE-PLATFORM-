/** Demo-only data adapter. No Supabase network client is created or called.
 * Real data is unavailable until server-verified tenant permissions are built. */
import {
    MOCK_PROJECTS, MOCK_CLIENTS, MOCK_INVOICES, MOCK_MESSAGES,
    MOCK_ACTIVITIES, MOCK_NOTIFICATIONS, MOCK_DASHBOARD_STATS,
    MOCK_REVENUE_DATA, MOCK_PIPELINE_DATA, PORTFOLIO_ITEMS
} from '@/data/mock-data';
import type {
    Project, Client, Invoice, Message, Activity, Notification,
    DashboardStats, RevenueData, PipelineData, ProjectStatus
} from '@/types';
import { dataMode, isDemo, readDemo, scopeProjects, projectAccessible, scopeMessages,
    DEMO_CLIENT_ID, DEMO_ADMIN_ID, type DemoScope } from '@/services/data-policy';

function demo<T>(producer: () => T): T {
    const result = readDemo(dataMode, producer);
    if (result.provenance === 'unavailable') throw new Error(result.reason);
    return result.data;
}

export async function fetchProjects(scope: DemoScope = 'client'): Promise<Project[]> {
    return demo(() => scopeProjects(MOCK_PROJECTS, scope));
}
export async function fetchProject(id: string, scope: DemoScope = 'client'): Promise<Project | null> {
    return demo(() => scopeProjects(MOCK_PROJECTS, scope).find(p => p.id === id) ?? null);
}
export async function createProject(_project: Project): Promise<Project | null> { return null; }
export async function updateProject(_id: string, _updates: Partial<Project>): Promise<Project | null> { return null; }
export async function updateProjectStatus(id: string, _status: ProjectStatus): Promise<boolean> {
    return isDemo && projectAccessible(MOCK_PROJECTS, id, 'admin');
}

export async function fetchClients(scope: DemoScope = 'client'): Promise<Client[]> {
    return demo(() => scope === 'admin' ? MOCK_CLIENTS : MOCK_CLIENTS.filter(c => c.id === DEMO_CLIENT_ID));
}
export async function createClient(_client: Client): Promise<Client | null> { return null; }

export async function fetchInvoices(scope: DemoScope = 'client'): Promise<Invoice[]> {
    return demo(() => scopeProjects(MOCK_INVOICES, scope).filter(i =>
        projectAccessible(MOCK_PROJECTS, i.projectId, scope)));
}
// Payment/settlement and billing writes are never simulated as provider success.
export async function createInvoice(_invoice: Invoice): Promise<Invoice | null> { return null; }
export async function updateInvoice(_id: string, _updates: Partial<Invoice>): Promise<boolean> { return false; }

export async function fetchMessages(projectId?: string, scope: DemoScope = 'client'): Promise<Message[]> {
    return demo(() => projectId
        ? scopeMessages(MOCK_MESSAGES, MOCK_PROJECTS, projectId, scope)
        : MOCK_MESSAGES.filter(m => projectAccessible(MOCK_PROJECTS, m.projectId, scope)));
}
export async function sendMessage(_msg: Omit<Message, 'id' | 'createdAt'>): Promise<Message | null> { return null; }
export function subscribeMessages(_projectId: string, _cb: (msg: Message) => void): null { return null; }

export async function fetchActivities(scope: DemoScope = 'client'): Promise<Activity[]> {
    return demo(() => MOCK_ACTIVITIES.filter(a => scope === 'admin' ||
        (!!a.projectId && projectAccessible(MOCK_PROJECTS, a.projectId, scope))));
}
export async function logActivity(_activity: Activity): Promise<void> { /* no write */ }

export async function fetchNotifications(scope: DemoScope = 'client'): Promise<Notification[]> {
    return demo(() => MOCK_NOTIFICATIONS.filter(n => n.userId === (scope === 'admin' ? DEMO_ADMIN_ID : DEMO_CLIENT_ID)));
}
export async function markNotificationRead(_id: string): Promise<void> { /* demo local state only */ }

export interface PortfolioItem {
    id: string; title: string; description: string; image: string;
    liveUrl: string; tags: string[]; client: string; date: string;
    stats: { views: string; likes: number };
}
export async function fetchPortfolio(): Promise<PortfolioItem[]> {
    return demo(() => PORTFOLIO_ITEMS);
}
export async function createPortfolioItem(item: PortfolioItem): Promise<PortfolioItem | null> {
    return isDemo ? structuredClone(item) : null;
}
export async function deletePortfolioItem(_id: string): Promise<boolean> { return isDemo; }
export async function uploadFile(_file: File): Promise<string | null> { return null; }

export async function fetchDashboardStats(scope: DemoScope = 'client'): Promise<DashboardStats> {
    if (scope === 'admin') return demo(() => MOCK_DASHBOARD_STATS);
    return demo(() => {
        const projects = scopeProjects(MOCK_PROJECTS, scope);
        const invoices = scopeProjects(MOCK_INVOICES, scope);
        return {
            totalProjects: projects.length,
            activeProjects: projects.filter(p => !['completed', 'lead'].includes(p.status)).length,
            completedProjects: projects.filter(p => p.status === 'completed').length,
            pendingPayments: invoices.filter(i => ['sent', 'overdue'].includes(i.status)).reduce((s, i) => s + i.totalAmount, 0),
            revenue: invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.totalAmount, 0),
            newLeads: projects.filter(p => p.status === 'lead').length,
            overdueInvoices: invoices.filter(i => i.status === 'overdue').length,
            supportTickets: 0,
        };
    });
}
export async function fetchRevenueData(scope: DemoScope = 'client'): Promise<RevenueData[]> {
    return demo(() => scope === 'admin' ? MOCK_REVENUE_DATA : []);
}
export async function fetchPipelineData(scope: DemoScope = 'client'): Promise<PipelineData[]> {
    return demo(() => scope === 'admin' ? MOCK_PIPELINE_DATA : []);
}
export function subscribeProjects(_cb: (project: Project) => void): null { return null; }
// Backward compatibility only: never reports live unless an authorized backend exists.
export const isLive = false;
