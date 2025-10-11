import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../context/ChatContext';
import { useTranslation } from '../hooks/useTranslation';
import { useAdminSettings } from '../context/AdminSettingsContext';
import { useNotification } from '../hooks/useNotification';
import { ChatMessage } from '../types';
import { Icon } from './Icons';
import { chatWithGemini } from '../services/geminiService';
import { chatWithOpenAI } from '../services/openaiService';
import { NavigationIntent } from '../App';

interface ChatAssistantProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const ChatAssistant: React.FC<ChatAssistantProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const { isOpen, setIsOpen, messages, addMessage, updateLastMessage, isLoading, setIsLoading, clearChat } = useChat();
    const { settings } = useAdminSettings();
    const { addNotification } = useNotification();
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 300); // Allow for transition
        }
    }, [isOpen]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedInput = inputValue.trim();
        if (!trimmedInput || isLoading) return;

        addMessage({ sender: 'user', text: trimmedInput });
        setInputValue('');
        setIsLoading(true);
        addMessage({ sender: 'ai', isLoading: true });

        const provider = settings.chatProvider;
        const apiKey = provider === 'gemini' ? settings.geminiApiKey : settings.openaiApiKey;
        
        if (!apiKey) {
            updateLastMessage({ text: t('chat_error_no_api_key'), isLoading: false });
            setIsLoading(false);
            return;
        }
        
        // FIX: Explicitly type the history array to ensure all its elements, including the new user message,
        // conform to the ChatMessage interface. This prevents TypeScript from widening the type of the 'sender' property to a generic 'string'.
        const history: ChatMessage[] = [...messages, {id: '', sender: 'user', text: trimmedInput}];
        
        let result;
        if (provider === 'gemini') {
            result = await chatWithGemini(apiKey, history);
        } else {
            result = await chatWithOpenAI(apiKey, history);
        }

        if (result.text) {
            updateLastMessage({ text: result.text, isLoading: false });
        } else {
            updateLastMessage({ text: t(result.error || 'api_unexpectedError'), isLoading: false });
        }
        setIsLoading(false);
    };

    const handleActionClick = (action: ChatMessage['actions'][0]) => {
        if (action.type === 'book-appointment') {
            onNavigate({ view: 'booking' });
            setIsOpen(false);
        } else if (action.type === 'try-style') {
            addNotification({type: 'info', title: 'Coming Soon!', message: 'This feature is under development.'});
        }
    };
    
    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="chat-bubble"
                aria-label={t('chat_open')}
            >
                <Icon id="message-circle" className="w-8 h-8 text-black" />
            </button>
        );
    }
    
    const ChatWindow = () => (
         <div className={`chat-window ${!isOpen ? 'hidden' : ''}`} role="dialog" aria-modal="true" aria-labelledby="chat-title">
            <div className="flex justify-between items-center p-4 border-b border-gray-700 bg-gray-900/80">
                <h2 id="chat-title" className="text-xl font-serif font-bold text-white">{t('chat_title')}</h2>
                <div className="flex items-center gap-2">
                    <button onClick={clearChat} className="text-gray-400 hover:text-white" aria-label={t('chat_clear')}><Icon id="trash-2" className="w-5 h-5" /></button>
                    <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white" aria-label={t('chat_close')}><Icon id="close" className="w-6 h-6" /></button>
                </div>
            </div>
            <div className="chat-messages">
                {messages.length === 0 && (
                     <div className="chat-message ai">
                         <div className="bubble">
                            {t('chat_welcome')}
                         </div>
                    </div>
                )}
                {messages.map((msg) => (
                    <div key={msg.id} className={`chat-message ${msg.sender}`}>
                        <div className="bubble">
                            {msg.isLoading ? (
                                <div className="flex items-center justify-center gap-1.5 h-5">
                                    <span className="h-1.5 w-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="h-1.5 w-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="h-1.5 w-1.5 bg-current rounded-full animate-bounce"></span>
                                </div>
                            ) : (
                                <p>{msg.text}</p>
                            )}
                            {msg.actions && (
                                <div className="chat-message-actions">
                                    {msg.actions.map(action => (
                                        <button key={action.label} onClick={() => handleActionClick(action)} className="chat-message-action-btn">{action.label}</button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>
            <div className="chat-input-area">
                <form onSubmit={handleSendMessage} className="chat-input-wrapper">
                     <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder={t('chat_placeholder')}
                        className="chat-input"
                        disabled={isLoading}
                    />
                    <button type="submit" className="chat-input-btn" disabled={isLoading || !inputValue.trim()} aria-label="Send message">
                        {isLoading ? <Icon id="loader" className="w-5 h-5 animate-spin" /> : <Icon id="send" className="w-5 h-5" />}
                    </button>
                </form>
            </div>
        </div>
    );


    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="chat-bubble"
                aria-label={t('chat_open')}
            >
                <Icon id="message-circle" className="w-8 h-8 text-black" />
            </button>
            <ChatWindow />
        </>
    );
};


export default ChatAssistant;