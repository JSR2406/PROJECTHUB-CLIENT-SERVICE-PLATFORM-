'use client';

import { useState, useRef, useEffect } from 'react';
import { useAppStore } from '@/store';
import { Send, Paperclip, Image as ImageIcon, Smile, Check, CheckCheck, Search, FileText } from 'lucide-react';
import { getMessages, sendMessage, Message } from '@/services/messaging';
import styles from './messages.module.css';

export default function MessagesPage() {
    const [activeProject, setActiveProject] = useState('prj-001');
    const [newMessage, setNewMessage] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const [isSending, setIsSending] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);
    const [messageError, setMessageError] = useState('');

    useEffect(() => {
        let active = true;
        setMessages([]);
        setMessageError('');
        getMessages(activeProject, 'client').then(data => {
            if (active) setMessages(data);
        }).catch(() => {
            if (active) setMessageError('Demo messages unavailable.');
        });
        return () => { active = false; };
    }, [activeProject]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages.length, activeProject]);

    const handleSend = async () => {
        if (!newMessage.trim()) return;
        setIsSending(true);

        const msg = {
            projectId: activeProject,
            senderId: 'client-001',
            senderName: 'Me',
            senderRole: 'client' as const,
            content: newMessage,
            type: 'text' as const,
            read: false,
        };

        const sent = await sendMessage(msg, 'client');
        if (sent) {
            setMessages((prev) => [...prev, sent]);
            setNewMessage('');
            setMessageError('');
        } else {
            setMessageError('Demo message not added. Check the project and message length.');
        }
        setIsSending(false);
    };


    const formatTime = (ts: string) => {
        return new Date(ts).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    };

    const { projects: allProjects } = useAppStore();
    const projectMessages = messages.filter((m) => m.projectId === activeProject);
    const projects = allProjects.filter((p) => p.status !== 'completed');
    const activeProjectData = allProjects.find(p => p.id === activeProject);

    return (
        <div className={styles.messagesPage}>
            {messageError && <p role="alert">{messageError}</p>}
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
                        const unread = projectMsgs.filter((m) => !m.read && m.senderRole === 'admin').length;

                        return (
                            <button
                                key={project.id}
                                className={`${styles.convItem} ${activeProject === project.id ? styles.convActive : ''}`}
                                onClick={() => setActiveProject(project.id)}
                            >
                                <div className={styles.convAvatar}>{project.clientName.charAt(0)}</div>
                                <div className={styles.convInfo}>
                                    <div className={styles.convTop}>
                                        <span className={styles.convName}>{project.title}</span>
                                        {lastMsg && <span className={styles.convTime}>{formatTime(lastMsg.createdAt)}</span>}
                                    </div>
                                    <div className={styles.convBottom}>
                                        <span className={styles.convPreview}>
                                            {lastMsg?.type === 'image' ? '📷 Image' : (lastMsg?.type === 'file' ? '📎 File' : (lastMsg?.content || 'No messages'))}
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
                        <div className={styles.chatAvatar}>A</div>
                        <div>
                            <h3 className={styles.chatName}>Support Team</h3>
                            <span className={styles.chatProject}>
                                {activeProjectData?.title || 'Project'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className={styles.chatBody}>
                    {projectMessages.length === 0 && <div className={styles.emptyChat}><p>Start the conversation!</p></div>}
                    {projectMessages.map((msg) => (
                        <div key={msg.id} className={`${styles.message} ${msg.senderRole === 'client' ? styles.sent : styles.received}`}>
                            <div className={styles.bubble}>
                                {msg.type === 'image' && msg.fileUrl ? (
                                    <img src={msg.fileUrl} alt="Sent image" style={{ maxWidth: '200px', borderRadius: '8px' }} />
                                ) : msg.type === 'file' && msg.fileUrl ? (
                                    <a href={msg.fileUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'inherit', textDecoration: 'underline' }}>
                                        <FileText size={16} /> Download File
                                    </a>
                                ) : (
                                    <p>{msg.content}</p>
                                )}
                                <div className={styles.bubbleMeta}>
                                    <span className={styles.bubbleTime}>{formatTime(msg.createdAt)}</span>
                                    {msg.senderRole === 'client' && (
                                        msg.read ? <CheckCheck size={14} className={styles.readIcon} /> : <Check size={14} />
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={chatEndRef} />
                </div>

                <div className={styles.chatInput}>
                    <button className={styles.inputAction} disabled aria-label="Attachments unavailable in demo" title="Attach File"><Paperclip size={18} /></button>
                    <button className={styles.inputAction} disabled aria-label="Attachments unavailable in demo" title="Send Image"><ImageIcon size={18} /></button>
                    <input
                        type="text"
                        placeholder="Add a fictional demo message…" maxLength={500}
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        className={styles.messageInput}
                        disabled={isSending}
                    />
                    <button className={styles.sendBtn} onClick={handleSend} aria-label="Add demo message (not sent)" disabled={!newMessage.trim() || isSending}>
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
