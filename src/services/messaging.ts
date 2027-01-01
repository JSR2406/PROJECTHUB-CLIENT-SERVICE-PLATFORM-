import { MOCK_MESSAGES, MOCK_PROJECTS } from '@/data/mock-data';
import { isDemo, scopeMessages, projectAccessible, demoSenderAllowed, type DemoScope } from '@/services/data-policy';

export interface Message {
    id: string;
    projectId: string;
    senderId: string;
    senderName: string;
    senderRole: 'admin' | 'client';
    content: string;
    type: 'text' | 'image' | 'video' | 'file';
    fileUrl?: string;
    read: boolean;
    createdAt: string;
}
const localMessages: Message[] = [];
export const getMessages = async (projectId: string, scope: DemoScope = 'client'): Promise<Message[]> => {
    if (!isDemo) throw new Error('Data unavailable: real messaging is not authorized.');
    return structuredClone(scopeMessages([...MOCK_MESSAGES, ...localMessages], MOCK_PROJECTS, projectId, scope));
};
export const sendMessage = async (message: Omit<Message, 'id' | 'createdAt'>, scope: DemoScope = 'client'): Promise<Message | null> => {
    if (!isDemo || !projectAccessible(MOCK_PROJECTS, message.projectId, scope)
        || !demoSenderAllowed(scope, message.senderId, message.senderRole)
        || message.type !== 'text' || message.fileUrl || !message.content.trim() || message.content.length > 500
        || localMessages.length >= 100) return null;
    const newMessage: Message = {
        ...message, content: message.content.trim(), id: 'demo-' + crypto.randomUUID(),
        createdAt: new Date().toISOString(),
    };
    localMessages.push(newMessage); // demo, memory only; never sent to anyone
    return structuredClone(newMessage);
};
export const subscribeToMessages = (_projectId: string, _cb: (payload: { new: Message }) => void): { unsubscribe(): void } | null => null;
export const uploadFile = async (_file: File): Promise<string | null> => null;
