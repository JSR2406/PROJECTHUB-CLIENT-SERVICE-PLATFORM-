// ============= PROJECT TYPES =============
export type ProjectStatus = 'lead' | 'requirements' | 'development' | 'review' | 'revision' | 'completed';

export type ServiceType =
    | 'basic-website'
    | 'ecommerce'
    | 'appointment-system'
    | 'portfolio'
    | 'custom-webapp';

export type PackageType = 'starter' | 'standard' | 'premium' | 'custom';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface Project {
    id: string;
    projectNumber: string;
    title: string;
    description: string;
    clientId: string;
    clientName: string;
    clientAvatar?: string;
    service: ServiceType;
    package: PackageType;
    status: ProjectStatus;
    priority: Priority;
    budget: number;
    paidAmount: number;
    startDate: string;
    deadline: string;
    progress: number;
    lastActivity: string;
    createdAt: string;
    updatedAt: string;
}

export interface ProjectRequirement {
    id: string;
    projectId: string;
    category: string;
    field: string;
    value: string;
}

// ============= CLIENT TYPES =============
export interface Client {
    id: string;
    name: string;
    email: string;
    phone: string;
    company?: string;
    avatar?: string;
    projectCount: number;
    totalSpent: number;
    joinedAt: string;
    lastActive: string;
}

// ============= INVOICE TYPES =============
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';

export interface Invoice {
    id: string;
    invoiceNumber: string;
    projectId: string;
    projectTitle: string;
    clientId: string;
    clientName: string;
    amount: number;
    gst: number;
    totalAmount: number;
    status: InvoiceStatus;
    dueDate: string;
    paidAt?: string;
    createdAt: string;
    items: InvoiceItem[];
}

export interface InvoiceItem {
    id: string;
    description: string;
    quantity: number;
    rate: number;
    amount: number;
}

// ============= MESSAGE TYPES =============
export interface Message {
    id: string;
    projectId: string;
    senderId: string;
    senderName: string;
    senderAvatar?: string;
    senderRole: 'client' | 'admin';
    content: string;
    type: 'text' | 'image' | 'file';
    fileUrl?: string;
    fileName?: string;
    fileSize?: number;
    read: boolean;
    createdAt: string;
}

// ============= FILE TYPES =============
export interface ProjectFile {
    id: string;
    projectId: string;
    name: string;
    url: string;
    type: string;
    size: number;
    category: 'logo' | 'content' | 'images' | 'documents' | 'deliverables';
    uploadedBy: string;
    uploadedAt: string;
    thumbnail?: string;
}

// ============= ACTIVITY TYPES =============
export interface Activity {
    id: string;
    projectId?: string;
    projectTitle?: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    action: string;
    description: string;
    type: 'project' | 'payment' | 'message' | 'file' | 'status' | 'system';
    timestamp: string;
}

// ============= NOTIFICATION TYPES =============
export interface Notification {
    id: string;
    userId: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    read: boolean;
    actionUrl?: string;
    timestamp: string;
}

// ============= SERVICE TYPES =============
export interface ServiceOption {
    id: ServiceType;
    name: string;
    description: string;
    icon: string;
    popular: boolean;
    priceRange: string;
    timeline: string;
    features: string[];
    techStack: string[];
    packages: PackageOption[];
}

export interface PackageOption {
    id: PackageType;
    name: string;
    price: number;
    features: string[];
    recommended?: boolean;
}

// ============= WIZARD TYPES =============
export interface WizardState {
    step: number;
    service: ServiceType | null;
    package: PackageType | null;
    projectDetails: {
        title: string;
        description: string;
        startDate: string;
        deadline: string;
        budget: number;
        contentStatus: 'ready' | 'partial' | 'need-help';
        hasLogo: boolean;
    };
    requirements: Record<string, string | string[] | boolean>;
    isDraft: boolean;
}

// ============= DASHBOARD STATS =============
export interface DashboardStats {
    totalProjects: number;
    activeProjects: number;
    completedProjects: number;
    pendingPayments: number;
    revenue: number;
    newLeads: number;
    overdueInvoices: number;
    supportTickets: number;
}

// ============= ADMIN METRICS =============
export interface RevenueData {
    date: string;
    revenue: number;
    projects: number;
}

export interface PipelineData {
    stage: string;
    count: number;
    value: number;
}

// ============= KANBAN TYPES =============
export interface KanbanColumn {
    id: ProjectStatus;
    title: string;
    color: string;
    projects: Project[];
}
