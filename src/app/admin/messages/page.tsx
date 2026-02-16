'use client';

import { useState, useRef, useEffect } from 'react';
import { useAppStore } from '@/store';
import { Send, Paperclip, Image as ImageIcon, Check, CheckCheck, Search } from 'lucide-react';
import { getMessages, sendMessage, subscribeToMessages, uploadFile, Message } from '@/services/messaging';
import styles from './admin-messages.module.css';

export default function AdminMessagesPage() {
    const [activeProject, setActiveProject] = useState('prj-001');
    const [newMessage, setNewMessage] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const [isSending, setIsSending] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const formatTime = (ts: string) => {
        return new Date(ts).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    };

    // Fetch Messages
    const fetchMsgs = async () => {
        const data = await getMessages(activeProject);
        setMessages(data || []);
    };

    useEffect(() => {
        fetchMsgs();
        const subscription = subscribeToMessages(activeProject, (payload) => {
            setMessages((prev) => [...prev, payload.new as Message]);
        });
        const interval = setInterval(fetchMsgs, 2000);

        return () => {
            subscription?.unsubscribe();
            clearInterval(interval);
        };
    }, [activeProject]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages.length, activeProject]);

    const handleSend = async () => {
        if (!newMessage.trim()) return;
        setIsSending(true);

        const msg = {
            projectId: activeProject,
            senderId: 'admin-001',
            senderName: 'Support',
            senderRole: 'admin' as const,
            content: newMessage,
            type: 'text' as const,
            read: false,
        };

        const sent = await sendMessage(msg);
        if (sent) {
            setMessages((prev) => [...prev, sent]);
            setNewMessage('');
        }
        setIsSending(false);
    };

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setIsSending(true);
            const url = await uploadFile(file);
            console.log('Uploaded URL:', url);

            if (url) {
                const type = file.type.startsWith('image/') ? 'image' : (file.type.startsWith('video/') ? 'video' : 'file');
                const msg = {
                    projectId: activeProject,
                    senderId: 'admin-001',
                    senderName: 'Support',
                    senderRole: 'admin' as const,
                    content: type === 'image' ? 'Sent an image' : `Sent a file: ${file.name}`,
                    type: type as any,
                    fileUrl: url,
                    read: false,
                };
                const sent = await sendMessage(msg);
                if (sent) setMessages((prev) => [...prev, sent]);
            }
            setIsSending(false);
        }
    };

    const triggerFile = () => fileInputRef.current?.click();

    const { projects: allProjects } = useAppStore();
    const projectMessages = messages.filter((m) => m.projectId === activeProject);
    const projects = allProjects.filter((p) => p.status !== 'completed');
    const activeProjectData = allProjects.find(p => p.id === activeProject);

    return (
        <div className={styles.messagesPage}>
            {/* Conversation List */}
            <div className={styles.conversationList}>
                <div className={styles.convHeader}>
                    <h2>Messages</h2>
                    <div className={styles.convSearch}>
                        <Search size={14} />
                        <input type="text" placeholder="Search..." className={styles.convSearchInput} />
                    </div>
                </div>
                <div className={styles.convBody}>
                    {projects.map((project) => {
                        const projectMsgs = messages.filter(m => m.projectId === project.id);
                        const lastMsg = projectMsgs[projectMsgs.length - 1];
                        const unread = projectMsgs.filter((m) => !m.read && m.senderRole === 'client').length;

                        return (
                            <button
                                key={project.id}
                                className={`${styles.convItem} ${activeProject === project.id ? styles.convActive : ''}`}
                                onClick={() => setActiveProject(project.id)}
                            >
                                <div className={styles.convAvatar}>{project.clientName.charAt(0)}</div>
                                <div className={styles.convInfo}>
                                    <div className={styles.convTop}>
                                        <span className={styles.convName}>{project.clientName}</span>
                                        {lastMsg && <span className={styles.convTime}>{formatTime(lastMsg.createdAt)}</span>}
                                    </div>
                                    <div className={styles.convBottom}>
                                        <span className={styles.convPreview}>
                                            {lastMsg?.type === 'image' ? '📷 Image' : (lastMsg?.content || 'No messages')}
                                        </span>
                                        {unread > 0 && <span className={styles.convBadge}>{unread}</span>}
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Chat Area */}
            <div className={styles.chatArea}>
                <div className={styles.chatHeader}>
                    <div className={styles.chatHeaderInfo}>
                        <div className={styles.chatAvatar}>
                            {activeProjectData?.clientName?.charAt(0) || '?'}
                        </div>
                        <div>
                            <h3 className={styles.chatName}>
                                {activeProjectData?.clientName || 'Client'}
                            </h3>
                            <span className={styles.chatProject}>
                                {activeProjectData?.title || 'Project'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className={styles.chatBody}>
                    {projectMessages.map((msg) => (
                        <div key={msg.id} className={`${styles.message} ${msg.senderRole === 'admin' ? styles.sent : styles.received}`}>
                            <div className={styles.bubble}>
                                {msg.type === 'image' && msg.fileUrl ? (
                                    <img src={msg.fileUrl} alt="Sent image" style={{ maxWidth: '200px', borderRadius: '8px' }} />
                                ) : msg.type === 'file' && msg.fileUrl ? (
                                    <a href={msg.fileUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'inherit', textDecoration: 'underline' }}>
                                        Check File
                                    </a>
                                ) : (
                                    <p>{msg.content}</p>
                                )}
                                <div className={styles.bubbleMeta}>
                                    <span className={styles.bubbleTime}>{formatTime(msg.createdAt)}</span>
                                    {msg.senderRole === 'admin' && (
                                        msg.read ? <CheckCheck size={14} className={styles.readIcon} /> : <Check size={14} />
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={chatEndRef} />
                </div>

                <div className={styles.chatInput}>
                    <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" style={{ display: 'none' }} />
                    <button className={styles.inputAction} onClick={triggerFile}><Paperclip size={18} /></button>
                    <button className={styles.inputAction} onClick={triggerFile}><ImageIcon size={18} /></button>
                    <input
                        type="text"
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        className={styles.messageInput}
                        disabled={isSending}
                    />
                    <button className={styles.sendBtn} onClick={handleSend} disabled={!newMessage.trim() || isSending}>
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
