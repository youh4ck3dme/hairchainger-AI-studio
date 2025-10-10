import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { AdminSettings } from '../types';

interface AdminSettingsContextType {
    settings: AdminSettings;
    setSettings: (settings: AdminSettings) => void;
    saveSettings: () => void;
}

const AdminSettingsContext = createContext<AdminSettingsContextType | undefined>(undefined);

const getInitialSettings = (): AdminSettings => {
    try {
        const item = window.localStorage.getItem('papi_admin_settings');
        const defaultSettings: AdminSettings = {
            geminiApiKey: null,
            openaiApiKey: null,
            virtualTryOnProvider: 'gemini',
            chatProvider: 'gemini',
        };
        return item ? { ...defaultSettings, ...JSON.parse(item) } : defaultSettings;
    } catch (error) {
        console.warn('Error reading admin settings from localStorage', error);
        return {
            geminiApiKey: null,
            openaiApiKey: null,
            virtualTryOnProvider: 'gemini',
            chatProvider: 'gemini',
        };
    }
};

export const AdminSettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [settings, setSettings] = useState<AdminSettings>(getInitialSettings);

    const saveSettings = () => {
        try {
            window.localStorage.setItem('papi_admin_settings', JSON.stringify(settings));
        } catch (error) {
            console.warn('Error saving admin settings to localStorage', error);
        }
    };
    
    // Auto-save on change (for simplicity, but a manual save button is used in the UI)
    useEffect(() => {
        saveSettings();
    }, [settings]);


    return (
        <AdminSettingsContext.Provider value={{ settings, setSettings, saveSettings }}>
            {children}
        </AdminSettingsContext.Provider>
    );
};

export const useAdminSettings = () => {
    const context = useContext(AdminSettingsContext);
    if (context === undefined) {
        throw new Error('useAdminSettings must be used within an AdminSettingsProvider');
    }
    return context;
};
