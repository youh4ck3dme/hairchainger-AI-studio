import React, { useState, useRef } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { NavigationIntent } from '../App';
import SectionHeader from './SectionHeader';
import { Icon } from './Icons';
import { inspirationPromptsData, alterEgoPromptsData, sosScenariosData, hairchangerStyles } from '../constants';
import { useAdminSettings } from '../context/AdminSettingsContext';
import { useNotification } from '../hooks/useNotification';
import { useAuth } from '../context/AuthContext';
import { useSavedLooks } from '../context/SavedLooksContext';
import { editImageWithGemini } from '../services/geminiService';
import { editImageWithOpenAI } from '../services/openaiService';
import ARHairTryOn from './ARHairTryOn';

interface VirtualTryOnProps {
    onNavigate: (intent: NavigationIntent) => void;
}

type VtoTab = 'hairchanger' | 'inspiration' | 'alter-ego' | 'sos' | 'freeform' | 'ar';

const VirtualTryOn: React.FC<VirtualTryOnProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation<HTMLElement>();
    const { settings } = useAdminSettings();
    const { addNotification } = useNotification();
    const { isAuthenticated } = useAuth();
    const { saveLook } = useSavedLooks();
    
    const [activeTab, setActiveTab] = useState<VtoTab>('hairchanger');
    const [sourceImage, setSourceImage] = useState<string | null>(null);
    const [sourceImageType, setSourceImageType] = useState<string | null>(null);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [prompt, setPrompt] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSourceImageType(file.type);
            const reader = new FileReader();
            reader.onload = (event) => {
                setSourceImage(event.target?.result as string);
                setGeneratedImage(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleGenerate = async (finalPrompt: string) => {
        if (!sourceImage || !finalPrompt) {
            addNotification({ type: 'error', title: t('vto_error_title'), message: t('vto_error_no_image_prompt') });
            return;
        }

        const provider = settings.virtualTryOnProvider;
        const apiKey = provider === 'gemini' ? settings.geminiApiKey : settings.openaiApiKey;

        if (!apiKey) {
             addNotification({ type: 'error', title: t('vto_error_title'), message: t('vto_error_no_api_key').replace('{provider}', provider) });
             return;
        }

        setIsLoading(true);
        setGeneratedImage(null);

        const base64Data = sourceImage.split(',')[1];
        let result;

        if (provider === 'gemini') {
            result = await editImageWithGemini(apiKey, base64Data, sourceImageType!, finalPrompt);
        } else {
            result = await editImageWithOpenAI(apiKey, base64Data, finalPrompt);
        }
        
        if (result.data) {
            setGeneratedImage(`data:image/jpeg;base64,${result.data}`);
             addNotification({ type: 'success', title: t('vto_success_title'), message: t('vto_success_message') });
        } else {
            addNotification({ type: 'error', title: t('vto_error_title'), message: t(result.error || 'api_unexpectedError') });
        }

        setIsLoading(false);
    };
    
    const handleSaveLook = () => {
        if (generatedImage) {
            saveLook(generatedImage);
            addNotification({type: 'success', title: t('vto_lookSaved_title'), message: t('vto_lookSaved_message')});
        }
    };


    const renderTabContent = () => {
        // Common UI for image-based tabs
        const imageEditingUI = (
            <div className="vto-content-wrapper">
                 <div className="vto-image-panel">
                    <div className="vto-image-container">
                        <h3 className="vto-image-header">{t('vto_source_image_title')}</h3>
                        <div className="vto-image-box" onClick={() => fileInputRef.current?.click()}>
                            {sourceImage ? (
                                <img src={sourceImage} alt={t('vto_source_image_alt')} />
                            ) : (
                                <div className="vto-image-placeholder">
                                    <Icon id="camera" className="w-12 h-12 text-gray-500 mb-4" />
                                    <p className="font-bold text-white">{t('vto_upload_cta')}</p>
                                    <p className="text-sm text-gray-400">{t('vto_upload_subtext')}</p>
                                </div>
                            )}
                        </div>
                        <input type="file" accept="image/png, image/jpeg" ref={fileInputRef} onChange={handleImageUpload} className="hidden" />
                    </div>
                    <div className="vto-image-container">
                        <h3 className="vto-image-header">{t('vto_generated_image_title')}</h3>
                         <div className="vto-image-box">
                            {isLoading && <div className="vto-loader"><div className="spinner"></div></div>}
                            {generatedImage && !isLoading && <img src={generatedImage} alt={t('vto_generated_image_alt')} />}
                            {!generatedImage && !isLoading && <div className="vto-image-placeholder"><Icon id="sparkles" className="w-12 h-12 text-gray-500" /></div>}
                        </div>
                    </div>
                </div>
                {generatedImage && !isLoading && (
                    <div className="vto-actions">
                        <button onClick={() => fileInputRef.current?.click()} className="vto-action-btn"><Icon id="refresh" className="w-5 h-5"/>{t('vto_button_changePhoto')}</button>
                        {isAuthenticated && <button onClick={handleSaveLook} className="vto-action-btn"><Icon id="heart" className="w-5 h-5"/>{t('vto_button_saveLook')}</button>}
                    </div>
                )}
            </div>
        );

        switch (activeTab) {
            case 'hairchanger': return (
                <>
                    {imageEditingUI}
                    <div className="vto-controls">
                        <p className="vto-controls-title">{t('vto_hairchanger_title')}</p>
                        <div className="vto-grid">
                            {hairchangerStyles.map(s => <button key={s.id} className="vto-grid-item" onClick={() => handleGenerate(s.name)} disabled={!sourceImage || isLoading}><img src={s.image} alt={s.name} /><span>{s.name}</span></button>)}
                        </div>
                    </div>
                </>
            );
            case 'inspiration': return (
                <>
                    {imageEditingUI}
                    <div className="vto-controls">
                        <p className="vto-controls-title">{t('vto_inspiration_title')}</p>
                        <div className="vto-grid">
                            {inspirationPromptsData.map(p => <button key={p.id} className="vto-grid-item" onClick={() => handleGenerate(t(p.promptId))} disabled={!sourceImage || isLoading}><img src={p.image} alt={t(p.titleId)} /><span>{t(p.titleId)}</span></button>)}
                        </div>
                    </div>
                </>
            );
             case 'alter-ego': return (
                <>
                    {imageEditingUI}
                    <div className="vto-controls">
                        <p className="vto-controls-title">{t('vto_alterego_title')}</p>
                        <div className="vto-grid">
                            {alterEgoPromptsData.map(p => <button key={p.id} className="vto-grid-item" onClick={() => handleGenerate(t(p.promptId))} disabled={!sourceImage || isLoading}><img src={p.image} alt={t(p.titleId)} /><span>{t(p.titleId)}</span></button>)}
                        </div>
                    </div>
                </>
            );
            case 'sos': return (
                 <>
                    {imageEditingUI}
                    <div className="vto-controls">
                        <p className="vto-controls-title">{t('vto_sos_title')}</p>
                        <div className="vto-grid vto-grid-sos">
                            {sosScenariosData.map(p => <button key={p.id} className="vto-grid-item-sos" onClick={() => handleGenerate(t(p.promptId))} disabled={!sourceImage || isLoading}><Icon id={p.iconId} className="w-8 h-8"/><span>{t(p.titleId)}</span></button>)}
                        </div>
                    </div>
                </>
            )
            case 'freeform': return (
                <>
                    {imageEditingUI}
                    <div className="vto-controls">
                        <p className="vto-controls-title">{t('vto_freeform_title')}</p>
                         <div className="flex gap-2">
                             <input type="text" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={t('vto_freeform_placeholder')} className="vto-input" />
                             <button onClick={() => handleGenerate(prompt)} className="btn-primary text-base" disabled={!sourceImage || isLoading}>{t('vto_freeform_button')}</button>
                         </div>
                    </div>
                </>
            );
            case 'ar': return <ARHairTryOn />;
            default: return null;
        }
    };

    const TabButton: React.FC<{tab: VtoTab, label: string}> = ({tab, label}) => (
        <button onClick={() => setActiveTab(tab)} className={`vto-tab ${activeTab === tab ? 'active' : ''}`}>{label}</button>
    );

    return (
        <section ref={ref} id="virtual-try-on" className={`min-h-screen flex flex-col items-center justify-center py-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title={t('vto_title')} subtitle={t('vto_subtitle')} />
                <div className="vto-container">
                    <div className="vto-tabs">
                        <TabButton tab="hairchanger" label={t('vto_tab_hairchanger')} />
                        <TabButton tab="inspiration" label={t('vto_tab_inspiration')} />
                        <TabButton tab="alter-ego" label={t('vto_tab_alterego')} />
                        <TabButton tab="sos" label={t('vto_tab_sos')} />
                        <TabButton tab="freeform" label={t('vto_tab_freeform')} />
                        <TabButton tab="ar" label={t('vto_tab_ar')} />
                    </div>
                    <div className="vto-content">
                        {renderTabContent()}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VirtualTryOn;