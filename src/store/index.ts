import { create } from 'zustand';
import type { Project, Notification, WizardState, ProjectStatus, Client, Invoice, Activity } from '@/types';
import {
    fetchProjects, fetchClients, fetchInvoices, fetchActivities,
    fetchNotifications,
    fetchDashboardStats, fetchRevenueData, fetchPipelineData,
    type PortfolioItem, fetchPortfolio
} from '@/services/database';
import type { DashboardStats, RevenueData, PipelineData } from '@/types';
import { isDemo, scopeProjects, type DemoScope } from '@/services/data-policy';

let loadVersion = 0;
const emptyData = { projects: [], clients: [], invoices: [], activities: [], notifications: [], unreadCount: 0,
    dashboardStats: null, revenueData: [], pipelineData: [], portfolioItems: [], lastSyncTime: null };

// ============= APP STORE =============
interface AppState {
    // Sidebar
    sidebarOpen: boolean;
    sidebarCollapsed: boolean;
    toggleSidebar: () => void;
    toggleSidebarCollapse: () => void;

    // Online status
    isOnline: boolean;
    setOnline: (online: boolean) => void;
    lastSyncTime: string | null;
    setLastSyncTime: (time: string) => void;

    // PWA Install
    showInstallBanner: boolean;
    setShowInstallBanner: (show: boolean) => void;
    deferredPrompt: unknown;
    setDeferredPrompt: (prompt: unknown) => void;

    // Theme
    theme: 'dark' | 'light';
    toggleTheme: () => void;

    // Active view
    activeView: 'kanban' | 'table';
    setActiveView: (view: 'kanban' | 'table') => void;

    // Notifications
    notifications: Notification[];
    markNotificationRead: (id: string) => void;
    unreadCount: number;

    // Projects
    projects: Project[];
    setProjects: (projects: Project[]) => void;
    updateProjectStatus: (projectId: string, status: ProjectStatus) => void;

    // Clients
    clients: Client[];
    setClients: (clients: Client[]) => void;

    // Invoices
    invoices: Invoice[];
    setInvoices: (invoices: Invoice[]) => void;

    // Activities
    activities: Activity[];
    setActivities: (activities: Activity[]) => void;

    // Dashboard Stats
    dashboardStats: DashboardStats | null;
    revenueData: RevenueData[];
    pipelineData: PipelineData[];

    // Portfolio
    portfolioItems: PortfolioItem[];
    setPortfolioItems: (items: PortfolioItem[]) => void;

    // Data loading
    isLoading: boolean;
    isDataLoaded: boolean;
    dataScope: DemoScope | null;
    dataStatus: 'loading' | 'demo' | 'unavailable';
    loadAllData: (scope: DemoScope) => Promise<void>;
    clearData: () => void;

    // Search
    searchQuery: string;
    setSearchQuery: (query: string) => void;

    // Toast
    toasts: Toast[];
    addToast: (toast: Omit<Toast, 'id'>) => void;
    removeToast: (id: string) => void;
}

interface Toast {
    id: string;
    title: string;
    message: string;
    type: 'success' | 'error' | 'warning' | 'info';
}

export const useAppStore = create<AppState>((set, get) => ({
    // Sidebar
    sidebarOpen: false,
    sidebarCollapsed: false,
    toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
    toggleSidebarCollapse: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

    // Online
    isOnline: true,
    setOnline: (online) => set({ isOnline: online }),
    lastSyncTime: null,
    setLastSyncTime: (time) => set({ lastSyncTime: time }),

    // PWA
    showInstallBanner: false,
    setShowInstallBanner: (show) => set({ showInstallBanner: show }),
    deferredPrompt: null,
    setDeferredPrompt: (prompt) => set({ deferredPrompt: prompt }),

    // Theme
    theme: 'dark',
    toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),

    // View
    activeView: 'kanban',
    setActiveView: (view) => set({ activeView: view }),

    // Notifications
    notifications: [],
    markNotificationRead: (id) => {
        if (!isDemo || get().dataStatus !== 'demo') return;
        set((s) => ({
            notifications: s.notifications.map((n) =>
                n.id === id ? { ...n, read: true } : n
            ),
            unreadCount: s.notifications.filter((n) => !n.read && n.id !== id).length,
        }));
    },
    unreadCount: 0,

    // Projects
    projects: [],
    setProjects: (projects) => { if (isDemo && get().dataScope) set({ projects: scopeProjects(projects, get().dataScope!) }); },
    updateProjectStatus: (projectId, status) => {
        if (!isDemo || get().dataScope !== 'admin' || get().dataStatus !== 'demo') return;
        set((s) => ({
            projects: s.projects.map((p) =>
                p.id === projectId ? { ...p, status, updatedAt: new Date().toISOString() } : p
            ),
        }));
    },

    // Clients
    clients: [],
    setClients: (clients) => { if (isDemo && get().dataScope === 'admin') set({ clients }); },

    // Invoices
    invoices: [],
    setInvoices: () => { /* No browser invoice/payment mutations */ },

    // Activities
    activities: [],
    setActivities: (activities) => { if (isDemo && get().dataScope === 'admin') set({ activities }); },

    // Dashboard Stats
    dashboardStats: null,
    revenueData: [],
    pipelineData: [],

    // Portfolio
    portfolioItems: [],
    setPortfolioItems: (items) => { if (isDemo && get().dataScope === 'admin') set({ portfolioItems: items }); },

    // Data loading
    isLoading: false,
    isDataLoaded: false,
    dataScope: null,
    dataStatus: 'unavailable',
    clearData: () => {
        ++loadVersion;
        set({ ...emptyData, dataScope: null, dataStatus: 'unavailable', isLoading: false, isDataLoaded: false });
    },
    loadAllData: async (scope) => {
        if (get().dataScope === scope && (get().isDataLoaded || get().isLoading)) return;
        const version = ++loadVersion;
        set({ ...emptyData, dataScope: scope, isDataLoaded: false,
            isLoading: isDemo, dataStatus: isDemo ? 'loading' : 'unavailable' });
        if (!isDemo) return;
        try {
            const [projects, clients, invoices, activities, notifications, stats, revenue, pipeline, portfolio] = await Promise.all([
                fetchProjects(scope), fetchClients(scope), fetchInvoices(scope),
                fetchActivities(scope), fetchNotifications(scope), fetchDashboardStats(scope),
                fetchRevenueData(scope), fetchPipelineData(scope), fetchPortfolio(),
            ]);
            if (version !== loadVersion) return;
            set({
                projects, clients, invoices, activities, notifications,
                unreadCount: notifications.filter(n => !n.read).length,
                dashboardStats: stats, revenueData: revenue, pipelineData: pipeline, portfolioItems: portfolio,
                isDataLoaded: true, dataStatus: 'demo', lastSyncTime: null,
            });
        } catch {
            if (version === loadVersion) set({ ...emptyData, dataStatus: 'unavailable', isDataLoaded: false });
        } finally {
            if (version === loadVersion) set({ isLoading: false });
        }
    },

    // Search
    searchQuery: '',
    setSearchQuery: (query) => set({ searchQuery: query }),

    // Toast
    toasts: [],
    addToast: (toast) => {
        const id = Math.random().toString(36).slice(2);
        set((s) => ({ toasts: [...s.toasts, { ...toast, id }] }));
        setTimeout(() => get().removeToast(id), 5000);
    },
    removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

// ============= WIZARD STORE =============
interface WizardStore {
    wizard: WizardState;
    setStep: (step: number) => void;
    setService: (service: WizardState['service']) => void;
    setPackage: (pkg: WizardState['package']) => void;
    updateProjectDetails: (details: Partial<WizardState['projectDetails']>) => void;
    updateRequirements: (reqs: Record<string, string | string[] | boolean>) => void;
    resetWizard: () => void;
    saveDraft: () => void;
}

const initialWizard: WizardState = {
    step: 1,
    service: null,
    package: null,
    projectDetails: {
        title: '',
        description: '',
        startDate: '',
        deadline: '',
        budget: 0,
        contentStatus: 'partial',
        hasLogo: false,
    },
    requirements: {},
    isDraft: false,
};

export const useWizardStore = create<WizardStore>((set) => ({
    wizard: initialWizard,
    setStep: (step) => set((s) => ({ wizard: { ...s.wizard, step } })),
    setService: (service) => set((s) => ({ wizard: { ...s.wizard, service } })),
    setPackage: (pkg) => set((s) => ({ wizard: { ...s.wizard, package: pkg } })),
    updateProjectDetails: (details) =>
        set((s) => ({
            wizard: {
                ...s.wizard,
                projectDetails: { ...s.wizard.projectDetails, ...details },
            },
        })),
    updateRequirements: (reqs) =>
        set((s) => ({
            wizard: {
                ...s.wizard,
                requirements: { ...s.wizard.requirements, ...reqs },
            },
        })),
    resetWizard: () => set({ wizard: initialWizard }),
    saveDraft: () => set((s) => ({ wizard: { ...s.wizard, isDraft: true } })),
}));
