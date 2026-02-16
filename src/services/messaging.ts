
import { supabase } from '@/lib/supabase';
import { MOCK_MESSAGES } from '@/data/mock-data';

export interface Message {
    id: string;
    projectId: string; // Used to group conversations
    senderId: string;
    senderName: string;
    senderRole: 'admin' | 'client';
    content: string;
    type: 'text' | 'image' | 'video' | 'file';
    fileUrl?: string;
    read: boolean;
    createdAt: string;
}

const isSupabaseConfigured = !!process.env.NEXT_PUBLIC_SUPABASE_URL;

// --- GET MESSAGES ---
export const getMessages = async (projectId: string): Promise<Message[]> => {
    if (isSupabaseConfigured) {
        const { data, error } = await supabase
            .from('messages')
            .select('*')
            .eq('project_id', projectId)
            .order('created_at', { ascending: true });

        if (error) {
            console.error('Error fetching messages:', error);
            return [];
        }
        // Map snake_case to camelCase
        return data.map((d: any) => ({
            id: d.id,
            projectId: d.project_id,
            senderId: d.sender_id,
            senderName: 'User', // Schema doesn't store name yet, can add or infer
            senderRole: d.sender_role as 'admin' | 'client',
            content: d.content,
            type: d.type as any,
            fileUrl: d.file_url,
            read: d.read,
            createdAt: d.created_at
        }));
    } else {
        // Fallback logic
        const stored = typeof window !== 'undefined' ? localStorage.getItem('ph_messages') : null;
        return stored ? JSON.parse(stored) : MOCK_MESSAGES;
    }
};

// --- SEND MESSAGE ---
export const sendMessage = async (message: Omit<Message, 'id' | 'createdAt'>): Promise<Message | null> => {
    if (isSupabaseConfigured) {
        // Map camelCase to snake_case for DB
        const dbPayload = {
            project_id: message.projectId,
            sender_id: message.senderId,
            sender_role: message.senderRole,
            content: message.content,
            type: message.type,
            file_url: message.fileUrl,
            read: message.read,
            // created_at is auto
        };

        const { data, error } = await supabase
            .from('messages')
            .insert([dbPayload])
            .select()
            .single();

        if (error) {
            console.error('Error sending message:', error);
            return null;
        }

        // Map response back
        return {
            id: data.id,
            projectId: data.project_id,
            senderId: data.sender_id,
            senderName: message.senderName, // Keep existing name
            senderRole: data.sender_role,
            content: data.content,
            type: data.type,
            fileUrl: data.file_url,
            read: data.read,
            createdAt: data.created_at
        };
    } else {
        // LocalStorage Logic
        const newMessage = {
            ...message,
            id: `msg-${Date.now()}`,
            createdAt: new Date().toISOString()
        } as Message;
        // Note: consumer updates local state manually
        return newMessage;
    }
};

// --- REALTIME SUBSCRIPTION ---
export const subscribeToMessages = (projectId: string, callback: (payload: any) => void) => {
    if (!isSupabaseConfigured) return null;

    return supabase
        .channel('messages')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `project_id=eq.${projectId}` }, (payload) => {
            // Map payload.new to camelCase
            const d = payload.new;
            const mapped = {
                id: d.id,
                projectId: d.project_id,
                senderId: d.sender_id,
                senderName: 'User',
                senderRole: d.sender_role,
                content: d.content,
                type: d.type,
                fileUrl: d.file_url,
                read: d.read,
                createdAt: d.created_at
            };
            callback({ new: mapped });
        })
        .subscribe();
};

// --- FILE UPLOAD ---
export const uploadFile = async (file: File): Promise<string | null> => {
    if (!isSupabaseConfigured) return null;

    const performUpload = async () => {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('attachments')
            .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from('attachments').getPublicUrl(filePath);
        return data.publicUrl;
    };

    try {
        return await performUpload();
    } catch (error) {
        console.error('Error uploading file:', error);
        return null;
    }
};
