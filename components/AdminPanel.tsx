import React, { useState, useEffect } from 'react';
import { useAdminSettings } from '../context/AdminSettingsContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../hooks/useNotification';
import { Icon } from './Icons';
import Logo from './Logo';

const AdminPanel: React.FC = () => {
    const { settings, setSettings, saveSettings } = useAdminSettings();
    const { logout } = useAuth();
    const { addNotification } = useNotification();
    const [localSettings, setLocalSettings] = useState(settings);

    useEffect(() => {
        setLocalSettings(settings);
    }, [settings]);

    const handleSave = () => {
        setSettings(localSettings);
        saveSettings();
        addNotification({
            type: 'success',
            title: 'Settings Saved',
            message: 'Your AI settings have been updated.',
        });
    };
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setLocalSettings(prev => ({ ...prev, [name]: value }));
    };

    const handleProviderChange = (feature: 'chatProvider' | 'virtualTryOnProvider', provider: 'gemini' | 'openai') => {
        setLocalSettings(prev => ({ ...prev, [feature]: provider }));
    };

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <header className="max-w-5xl mx-auto flex justify-between items-center mb-12">
                <div className="flex items-center gap-4">
                     <Logo className="h-12 w-auto" />
                     <h1 className="text-3xl font-serif font-bold text-white">Admin Panel</h1>
                </div>
                <button
                    onClick={logout}
                    className="btn-secondary !rounded-md flex items-center gap-2"
                >
                    <Icon id="log-out" className="w-5 h-5" />
                    Logout
                </button>
            </header>

            <main className="max-w-5xl mx-auto">
                <div className="content-pane">
                    <h2 className="text-3xl font-serif font-bold text-white mb-8 border-b border-gray-700 pb-4 flex items-center gap-3">
                        <Icon id="settings" className="w-7 h-7" />
                        AI Settings
                    </h2>

                    <div className="space-y-8">
                        {/* API Keys */}
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="geminiApiKey" className="block text-sm font-medium text-gray-300 mb-2">Google Gemini API Key</label>
                                <input
                                    type="password"
                                    id="geminiApiKey"
                                    name="geminiApiKey"
                                    value={localSettings.geminiApiKey || ''}
                                    onChange={handleInputChange}
                                    placeholder="Enter your Gemini API Key"
                                    className="form-input"
                                />
                            </div>
                            <div>
                                <label htmlFor="openaiApiKey" className="block text-sm font-medium text-gray-300 mb-2">OpenAI API Key</label>
                                <input
                                    type="password"
                                    id="openaiApiKey"
                                    name="openaiApiKey"
                                    value={localSettings.openaiApiKey || ''}
                                    onChange={handleInputChange}
                                    placeholder="Enter your OpenAI API Key"
                                    className="form-input"
                                />
                            </div>
                        </div>

                        {/* Provider Selection */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-gray-700">
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-4">AI Chat Assistant (Sofia)</h3>
                                <div className="space-y-3">
                                    <RadioProvider
                                        id="chat-gemini"
                                        name="chatProvider"
                                        label="Google Gemini"
                                        checked={localSettings.chatProvider === 'gemini'}
                                        onChange={() => handleProviderChange('chatProvider', 'gemini')}
                                    />
                                    <RadioProvider
                                        id="chat-openai"
                                        name="chatProvider"
                                        label="OpenAI GPT"
                                        checked={localSettings.chatProvider === 'openai'}
                                        onChange={() => handleProviderChange('chatProvider', 'openai')}
                                    />
                                </div>
                            </div>
                             <div>
                                <h3 className="text-lg font-semibold text-white mb-4">Virtual Try-On</h3>
                                <div className="space-y-3">
                                    <RadioProvider
                                        id="vto-gemini"
                                        name="virtualTryOnProvider"
                                        label="Google Gemini"
                                        checked={localSettings.virtualTryOnProvider === 'gemini'}
                                        onChange={() => handleProviderChange('virtualTryOnProvider', 'gemini')}
                                    />
                                    <RadioProvider
                                        id="vto-openai"
                                        name="virtualTryOnProvider"
                                        label="OpenAI DALL-E"
                                        checked={localSettings.virtualTryOnProvider === 'openai'}
                                        onChange={() => handleProviderChange('virtualTryOnProvider', 'openai')}
                                    />
                                </div>
                            </div>
                        </div>
                        
                        {/* Save Button */}
                        <div className="pt-8 border-t border-gray-700 text-right">
                             <button
                                onClick={handleSave}
                                className="btn-primary"
                            >
                                Save Settings
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

const RadioProvider: React.FC<{id: string, name: string, label: string, checked: boolean, onChange: () => void}> = ({ id, name, label, checked, onChange }) => (
    <label htmlFor={id} className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 bg-gray-800/50"
        style={{ borderColor: checked ? 'var(--color-accent)' : '#374151' }}
    >
        <input
            type="radio"
            id={id}
            name={name}
            checked={checked}
            onChange={onChange}
            className="h-4 w-4 text-[var(--color-accent)] bg-gray-700 border-gray-600 focus:ring-[var(--color-accent)]"
        />
        <span className="ml-3 text-sm font-medium text-white">{label}</span>
    </label>
);


export default AdminPanel;