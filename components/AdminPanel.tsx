import React from 'react';
import SectionHeader from './SectionHeader';
import { useTranslation } from '../hooks/useTranslation';

const AdminPanel: React.FC = () => {
    const { t } = useTranslation();
    return (
        <div className="min-h-screen py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto animate-fade-in-up">
                <SectionHeader title={t('admin_panel_title')} subtitle={t('admin_panel_subtitle')} />
                <div className="content-pane mt-8">
                    <p className="text-center text-gray-300">
                        {t('admin_panel_welcome')}
                    </p>
                    <div className="mt-8 p-6 bg-yellow-900/50 border border-yellow-600 rounded-lg">
                        <h3 className="font-bold text-xl text-yellow-300">{t('admin_panel_api_note_title')}</h3>
                        <p className="text-yellow-200 mt-2">
                           {t('admin_panel_api_note_text')}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
