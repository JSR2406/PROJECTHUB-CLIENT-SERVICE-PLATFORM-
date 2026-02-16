import { supabase } from '@/lib/supabase';
import {
    MOCK_PROJECTS, MOCK_CLIENTS, MOCK_INVOICES, MOCK_MESSAGES,
    MOCK_ACTIVITIES, MOCK_NOTIFICATIONS, MOCK_DASHBOARD_STATS,
    MOCK_REVENUE_DATA, MOCK_PIPELINE_DATA, PORTFOLIO_ITEMS
} from '@/data/mock-data';
import type {
    Project, Client, Invoice, Message, Activity,
    Notification, DashboardStats, RevenueData, PipelineData, ProjectStatus
} from '@/types';

// Check at module level — NEXT_PUBLIC_ vars are inlined at build time
const isLive = typeof window !== 'undefined'
    ? !!process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://placeholder.supabase.co'
    : false;

// ============================================================
// HELPER: snake_case ↔ camelCase mappers
// ============================================================
const snakeToCamel = (s: string) => s.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
const camelToSnake = (s: string) => s.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);

function mapRow<T>(row: Record<string, any>): T {
    const out: Record<string, any> = {};
    for (const key of Object.keys(row)) {
        out[snakeToCamel(key)] = row[key];
    }
    return out as T;
}

function mapPayload(obj: Record<string, any>): Record<string, any> {
    const out: Record<string, any> = {};
    for (const key of Object.keys(obj)) {
        if (obj[key] !== undefined) out[camelToSnake(key)] = obj[key];
    }
    return out;
}

// ============================================================
// PROJECTS
// ============================================================
export async function fetchProjects(): Promise<Project[]> {
    if (!isLive) return MOCK_PROJECTS;
    const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
    if (error) { console.error('fetchProjects', error); return MOCK_PROJECTS; }
    return data.map((r: any) => mapRow<Project>(r));
}

export async function fetchProject(id: string): Promise<Project | null> {
    if (!isLive) return MOCK_PROJECTS.find(p => p.id === id) || null;
    const { data, error } = await supabase.from('projects').select('*').eq('id', id).single();
    if (error) return null;
    return mapRow<Project>(data);
}

export async function createProject(project: Project): Promise<Project | null> {
    if (!isLive) return project; // no-op in mock
    const { data, error } = await supabase.from('projects').insert([mapPayload(project as any)]).select().single();
    if (error) { console.error('createProject', error); return null; }
    return mapRow<Project>(data);
}

export async function updateProject(id: string, updates: Partial<Project>): Promise<Project | null> {
    if (!isLive) return null;
    const payload = mapPayload(updates as any);
    payload.updated_at = new Date().toISOString();
    const { data, error } = await supabase.from('projects').update(payload).eq('id', id).select().single();
    if (error) { console.error('updateProject', error); return null; }
    return mapRow<Project>(data);
}

export async function updateProjectStatus(id: string, status: ProjectStatus): Promise<boolean> {
    if (!isLive) return false;
    const { error } = await supabase.from('projects').update({
        status, updated_at: new Date().toISOString()
    }).eq('id', id);
    return !error;
}

// ============================================================
// CLIENTS
// ============================================================
export async function fetchClients(): Promise<Client[]> {
    if (!isLive) return MOCK_CLIENTS;
    const { data, error } = await supabase.from('clients').select('*').order('joined_at', { ascending: false });
    if (error) { console.error('fetchClients', error); return MOCK_CLIENTS; }
    return data.map((r: any) => mapRow<Client>(r));
}

export async function createClient(client: Client): Promise<Client | null> {
    if (!isLive) return client;
    const { data, error } = await supabase.from('clients').insert([mapPayload(client as any)]).select().single();
    if (error) { console.error('createClient', error); return null; }
    return mapRow<Client>(data);
}

// ============================================================
// INVOICES
// ============================================================
export async function fetchInvoices(): Promise<Invoice[]> {
    if (!isLive) return MOCK_INVOICES;
    const { data, error } = await supabase.from('invoices').select('*').order('created_at', { ascending: false });
    if (error) { console.error('fetchInvoices', error); return MOCK_INVOICES; }
    return data.map((r: any) => mapRow<Invoice>(r));
}

export async function createInvoice(invoice: Invoice): Promise<Invoice | null> {
    if (!isLive) return invoice;
    const { data, error } = await supabase.from('invoices').insert([mapPayload(invoice as any)]).select().single();
    if (error) { console.error('createInvoice', error); return null; }
    return mapRow<Invoice>(data);
}

export async function updateInvoice(id: string, updates: Partial<Invoice>): Promise<boolean> {
    if (!isLive) return false;
    const { error } = await supabase.from('invoices').update(mapPayload(updates as any)).eq('id', id);
    return !error;
}

// ============================================================
// MESSAGES (reuse messaging.ts pattern but unified here)
// ============================================================
export async function fetchMessages(projectId?: string): Promise<Message[]> {
    if (!isLive) return MOCK_MESSAGES;
    let query = supabase.from('messages').select('*').order('created_at', { ascending: true });
    if (projectId) query = query.eq('project_id', projectId);
    const { data, error } = await query;
    if (error) { console.error('fetchMessages', error); return MOCK_MESSAGES; }
    return data.map((r: any) => mapRow<Message>(r));
}

export async function sendMessage(msg: Omit<Message, 'id' | 'createdAt'>): Promise<Message | null> {
    if (!isLive) {
        return { ...msg, id: `msg-${Date.now()}`, createdAt: new Date().toISOString() } as Message;
    }
    const payload = mapPayload(msg as any);
    delete payload.id; // let DB generate UUID
    const { data, error } = await supabase.from('messages').insert([payload]).select().single();
    if (error) { console.error('sendMessage', error); return null; }
    return mapRow<Message>(data);
}

export function subscribeMessages(projectId: string, cb: (msg: Message) => void) {
    if (!isLive) return null;
    return supabase
        .channel(`msg-${projectId}`)
        .on('postgres_changes', {
            event: 'INSERT', schema: 'public', table: 'messages',
            filter: `project_id=eq.${projectId}`
        }, (payload) => cb(mapRow<Message>(payload.new)))
        .subscribe();
}

// ============================================================
// ACTIVITIES
// ============================================================
export async function fetchActivities(): Promise<Activity[]> {
    if (!isLive) return MOCK_ACTIVITIES;
    const { data, error } = await supabase.from('activities').select('*').order('timestamp', { ascending: false });
    if (error) { console.error('fetchActivities', error); return MOCK_ACTIVITIES; }
    return data.map((r: any) => mapRow<Activity>(r));
}

export async function logActivity(activity: Activity): Promise<void> {
    if (!isLive) return;
    await supabase.from('activities').insert([mapPayload(activity as any)]);
}

// ============================================================
// NOTIFICATIONS
// ============================================================
export async function fetchNotifications(): Promise<Notification[]> {
    if (!isLive) return MOCK_NOTIFICATIONS;
    const { data, error } = await supabase.from('notifications').select('*').order('timestamp', { ascending: false });
    if (error) { console.error('fetchNotifications', error); return MOCK_NOTIFICATIONS; }
    return data.map((r: any) => mapRow<Notification>(r));
}

export async function markNotificationRead(id: string): Promise<void> {
    if (!isLive) return;
    await supabase.from('notifications').update({ read: true }).eq('id', id);
}

// ============================================================
// PORTFOLIO
// ============================================================
export interface PortfolioItem {
    id: string; title: string; description: string; image: string;
    liveUrl: string; tags: string[]; client: string; date: string;
    stats: { views: string; likes: number };
}

export async function fetchPortfolio(): Promise<PortfolioItem[]> {
    if (!isLive) return PORTFOLIO_ITEMS;
    const { data, error } = await supabase.from('portfolio').select('*').order('date', { ascending: false });
    if (error) { console.error('fetchPortfolio', error); return PORTFOLIO_ITEMS; }
    return data.map((r: any) => ({
        id: r.id, title: r.title, description: r.description, image: r.image,
        liveUrl: r.live_url, tags: r.tags || [], client: r.client, date: r.date,
        stats: { views: r.views || '0', likes: r.likes || 0 }
    }));
}

export async function createPortfolioItem(item: PortfolioItem): Promise<PortfolioItem | null> {
    if (!isLive) return item;
    const payload = {
        id: item.id, title: item.title, description: item.description,
        image: item.image, live_url: item.liveUrl, tags: item.tags,
        client: item.client, date: item.date, views: item.stats.views, likes: item.stats.likes
    };
    const { data, error } = await supabase.from('portfolio').insert([payload]).select().single();
    if (error) { console.error('createPortfolio', error); return null; }
    return {
        id: data.id, title: data.title, description: data.description, image: data.image,
        liveUrl: data.live_url, tags: data.tags, client: data.client, date: data.date,
        stats: { views: data.views, likes: data.likes }
    };
}

export async function deletePortfolioItem(id: string): Promise<boolean> {
    if (!isLive) return true;
    const { error } = await supabase.from('portfolio').delete().eq('id', id);
    return !error;
}

// ============================================================
// FILE UPLOAD
// ============================================================
export async function uploadFile(file: File): Promise<string | null> {
    if (!isLive) return null;
    const ext = file.name.split('.').pop();
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage.from('attachments').upload(path, file);
    if (error) { console.error('upload', error); return null; }
    return supabase.storage.from('attachments').getPublicUrl(path).data.publicUrl;
}

// ============================================================
// DASHBOARD STATS (computed from real data)
// ============================================================
export async function fetchDashboardStats(): Promise<DashboardStats> {
    if (!isLive) return MOCK_DASHBOARD_STATS;
    const [projects, invoices] = await Promise.all([fetchProjects(), fetchInvoices()]);
    const active = projects.filter(p => !['completed', 'lead'].includes(p.status));
    const completed = projects.filter(p => p.status === 'completed');
    const leads = projects.filter(p => p.status === 'lead');
    const paid = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + (i.totalAmount || 0), 0);
    const pending = invoices.filter(i => ['sent', 'overdue'].includes(i.status)).reduce((s, i) => s + (i.totalAmount || 0), 0);
    const overdue = invoices.filter(i => i.status === 'overdue').length;
    return {
        totalProjects: projects.length,
        activeProjects: active.length,
        completedProjects: completed.length,
        pendingPayments: pending,
        revenue: paid,
        newLeads: leads.length,
        overdueInvoices: overdue,
        supportTickets: 0,
    };
}

export async function fetchRevenueData(): Promise<RevenueData[]> {
    if (!isLive) return MOCK_REVENUE_DATA;
    // Build from invoices
    const invoices = await fetchInvoices();
    const paid = invoices.filter(i => i.status === 'paid' && i.paidAt).sort((a, b) => (a.paidAt || '').localeCompare(b.paidAt || ''));
    let cumulative = 0;
    return paid.map(i => {
        cumulative += i.totalAmount || 0;
        return { date: i.paidAt!, revenue: cumulative, projects: 0 };
    });
}

export async function fetchPipelineData(): Promise<PipelineData[]> {
    if (!isLive) return MOCK_PIPELINE_DATA;
    const projects = await fetchProjects();
    const stages: ProjectStatus[] = ['lead', 'requirements', 'development', 'review', 'revision', 'completed'];
    return stages.map(stage => {
        const matching = projects.filter(p => p.status === stage);
        return {
            stage: stage.charAt(0).toUpperCase() + stage.slice(1),
            count: matching.length,
            value: matching.reduce((s, p) => s + (p.budget || 0), 0),
        };
    });
}

// ============================================================
// REALTIME SUBSCRIPTIONS FOR PROJECTS
// ============================================================
export function subscribeProjects(cb: (project: Project) => void) {
    if (!isLive) return null;
    return supabase
        .channel('projects-realtime')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'projects' }, (payload) => {
            cb(mapRow<Project>(payload.new));
        })
        .subscribe();
}

export { isLive };
