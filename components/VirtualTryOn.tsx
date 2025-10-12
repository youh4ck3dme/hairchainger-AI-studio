import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { NavigationIntent } from '../App';
import SectionHeader from './SectionHeader';
import { Icon } from './Icons';
import { inspirationPromptsData, alterEgoPromptsData, sosScenariosData, hairchangerStyles } from '../constants';
import { useNotification } from '../hooks/useNotification';
import { useAuth } from '../context/AuthContext';
import { useSavedLooks } from '../context/SavedLooksContext';
import { editImageWithGemini } from '../services/geminiService';
import ARHairTryOn from './ARHairTryOn';
import { useChat } from '../context/ChatContext';

declare const faceapi: any;

interface VirtualTryOnProps {
    onNavigate: (intent: NavigationIntent) => void;
}

type VtoTab = 'hairchanger' | 'inspiration' | 'alter-ego' | 'sos' | 'freeform' | 'ar';
type FaceDetectorStatus = 'loading' | 'ready' | 'checking' | 'error';


const VirtualTryOn: React.FC<VirtualTryOnProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation<HTMLElement>();
    const { addNotification } = useNotification();
    const { isAuthenticated } = useAuth();
    const { saveLook } = useSavedLooks();
    const { userImageForTryOn, setUserImageForTryOn, userImageMimeType, setUserImageMimeType, stylePromptForTryOn, setStylePromptForTryOn } = useChat();

    
    const [activeTab, setActiveTab] = useState<VtoTab>('hairchanger');
    const [sourceImage, setSourceImage] = useState<string | null>(null);
    const [sourceImageType, setSourceImageType] = useState<string | null>(null);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [prompt, setPrompt] = useState('');
    const [isDraggingOver, setIsDraggingOver] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [faceDetectorStatus, setFaceDetectorStatus] = useState<FaceDetectorStatus>('loading');

    const handleGenerate = useCallback(async (finalPrompt: string) => {
        if (!sourceImage || !finalPrompt) {
            addNotification({ type: 'error', title: t('vto_error_title'), message: t('vto_error_no_image_prompt') });
            return;
        }

        setIsLoading(true);
        setGeneratedImage(null);

        const base64Data = sourceImage.split(',')[1];
        const result = await editImageWithGemini(base64Data, sourceImageType!, finalPrompt);
        
        if (result.data) {
            setGeneratedImage(`data:image/jpeg;base64,${result.data}`);
             addNotification({ type: 'success', title: t('vto_success_title'), message: t('vto_success_message') });
        } else {
            addNotification({ type: 'error', title: t('vto_error_title'), message: t(result.error || 'api_unexpectedError') });
        }

        setIsLoading(false);
    }, [sourceImage, sourceImageType, addNotification, t]);

    useEffect(() => {
        if (userImageForTryOn && stylePromptForTryOn && userImageMimeType) {
            setSourceImage(userImageForTryOn);
            setSourceImageType(userImageMimeType);
            handleGenerate(stylePromptForTryOn);
            
            // Clean up context state
            setUserImageForTryOn(null);
            setUserImageMimeType(null);
            setStylePromptForTryOn(null);
        }
    }, [userImageForTryOn, stylePromptForTryOn, userImageMimeType, handleGenerate, setUserImageForTryOn, setUserImageMimeType, setStylePromptForTryOn]);

    useEffect(() => {
        const loadModels = async () => {
            if (typeof faceapi === 'undefined') {
                setTimeout(loadModels, 100);
                return;
            }
            try {
                const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/';
                await faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL);
                setFaceDetectorStatus('ready');
            } catch (error) {
                console.error('Error loading face-api models:', error);
                addNotification({ type: 'error', title: t('vto_face_api_error_title'), message: t('vto_face_api_error_message') });
                setFaceDetectorStatus('error');
            }
        };
        loadModels();
    }, [addNotification, t]);
    
    const processFile = useCallback(async (file: File) => {
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            addNotification({ type: 'error', title: t('vto_error_title'), message: t('vto_error_invalid_file_type') });
            return;
        }
        
        if (faceDetectorStatus !== 'ready') {
             addNotification({ type: 'info', title: 'Moment...', message: t('vto_face_api_loading_models') });
             return;
        }

        setSourceImage(URL.createObjectURL(file));
        setGeneratedImage(null);
        setFaceDetectorStatus('checking');

        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        
        img.onload = async () => {
            try {
                const detections = await faceapi.detectAllFaces(img, new faceapi.SsdMobilenetv1Options());
                
                if (detections.length > 0) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        setSourceImage(event.target?.result as string);
                        setSourceImageType(file.type);
                    };
                    reader.readAsDataURL(file);
                } else {
                    addNotification({ type: 'warning', title: t('vto_face_not_detected_title'), message: t('vto_face_not_detected_message') });
                    setSourceImage(null);
                }
            } catch (error) {
                console.error('Face detection error:', error);
                addNotification({ type: 'error', title: t('vto_error_title'), message: 'An error occurred during image analysis.' });
                setSourceImage(null);
            } finally {
                setFaceDetectorStatus('ready');
                URL.revokeObjectURL(img.src);
            }
        };
        img.onerror = () => {
            addNotification({ type: 'error', title: t('vto_error_title'), message: 'Could not load the image for analysis.' });
            setFaceDetectorStatus('ready');
            URL.revokeObjectURL(img.src);
        };
    }, [faceDetectorStatus, addNotification, t]);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            processFile(file);
        }
    };
    
    const handleDragEvents = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };
    
    const handleDragEnter = (e: React.DragEvent) => {
        handleDragEvents(e);
        if (!uploaderState.disabled) {
            setIsDraggingOver(true);
        }
    };

    const handleDragLeave = (e: React.DragEvent) => {
        handleDragEvents(e);
        setIsDraggingOver(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        handleDragEvents(e);
        setIsDraggingOver(false);
        if (uploaderState.disabled) return;
        
        const file = e.dataTransfer.files?.[0];
        if (file) {
            processFile(file);
        }
    };

    const handleSaveLook = () => {
        if (generatedImage) {
            saveLook(generatedImage);
            addNotification({type: 'success', title: t('vto_lookSaved_title'), message: t('vto_lookSaved_message')});
        }
    };

    const getUploaderState = () => {
        switch (faceDetectorStatus) {
            case 'loading':
                return { disabled: true, title: t('vto_face_api_loading_models'), subtitle: t('vto_upload_subtext') };
            case 'checking':
                return { disabled: true, title: t('vto_face_checking'), subtitle: '...' };
            case 'ready':
                return { disabled: false, title: t('vto_upload_cta'), subtitle: t('vto_upload_subtext') };
            case 'error':
                 return { disabled: true, title: t('vto_face_api_error_title'), subtitle: t('vto_face_api_error_message') };
            default:
                 return { disabled: true, title: '', subtitle: ''};
        }
    };
    const uploaderState = getUploaderState();


    const renderTabContent = () => {
        // Common UI for image-based tabs
        const imageEditingUI = (
            <div className="vto-content-wrapper">
                 <div className="vto-image-panel">
                    <div className="vto-image-container">
                        <h3 className="vto-image-header">{t('vto_source_image_title')}</h3>
                        <div 
                            className={`vto-image-box ${isDraggingOver ? 'dragging-over' : ''}`}
                            onClick={() => !uploaderState.disabled && fileInputRef.current?.click()}
                            onDrop={handleDrop}
                            onDragOver={handleDragEnter}
                            onDragEnter={handleDragEnter}
                            onDragLeave={handleDragLeave}
                        >
                             {faceDetectorStatus === 'checking' && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 z-10">
                                    <div className="w-8 h-8 border-2 border-t-transparent border-[var(--color-accent)] rounded-full animate-spin"></div>
                                    <p className="mt-2 text-sm text-white">{t('vto_face_checking')}</p>
                                </div>
                            )}
                            {sourceImage ? (
                                <img src={sourceImage} alt={t('vto_source_image_alt')} loading="lazy" />
                            ) : (
                                <div className="vto-image-placeholder">
                                    <Icon id="camera" className="w-12 h-12 text-gray-500 mb-4" />
                                    <p className="font-bold text-white">{uploaderState.title}</p>
                                    <p className="text-sm text-gray-400">{uploaderState.subtitle}</p>
                                </div>
                            )}
                        </div>
                        <input type="file" accept="image/png, image/jpeg" ref={fileInputRef} onChange={handleImageUpload} className="hidden" disabled={uploaderState.disabled} />
                    </div>
                    <div className="vto-image-container">
                        <h3 className="vto-image-header">{t('vto_generated_image_title')}</h3>
                         <div className="vto-image-box">
                            {isLoading && <div className="vto-loader"><div className="spinner"></div></div>}
                            {generatedImage && !isLoading && <img src={generatedImage} alt={t('vto_generated_image_alt')} loading="lazy" />}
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
                            {hairchangerStyles.map(s => (
                                <button 
                                    key={s.id} 
                                    className="vto-grid-item vto-grid-item--animated group" 
                                    onClick={() => handleGenerate(s.name)} 
                                    disabled={!sourceImage || isLoading}
                                >
                                    <div 
                                        className="vto-animated-bg"
                                        style={{ backgroundImage: `url(${s.image})` }}
                                        aria-hidden="true"
                                    ></div>
                                    <div className="vto-animated-content">
                                        <Icon id="wand" className="w-10 h-10 text-gray-200 group-hover:text-[var(--color-accent)] transition-colors duration-300" />
                                        <span>{s.name}</span>
                                    </div>
                                </button>
                            ))}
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
                            {inspirationPromptsData.map(p => <button key={p.id} className="vto-grid-item" onClick={() => handleGenerate(t(p.promptId))} disabled={!sourceImage || isLoading}><img src={p.image} alt={t(p.titleId)} loading="lazy" /><span>{t(p.titleId)}</span></button>)}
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
                            {alterEgoPromptsData.map(p => <button key={p.id} className="vto-grid-item" onClick={() => handleGenerate(t(p.promptId))} disabled={!sourceImage || isLoading}><img src={p.image} alt={t(p.titleId)} loading="lazy" /><span>{t(p.titleId)}</span></button>)}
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
                             <label htmlFor="vto-freeform-prompt" className="sr-only">{t('vto_freeform_placeholder')}</label>
                             <input 
                                id="vto-freeform-prompt"
                                name="prompt"
                                type="text" 
                                value={prompt} 
                                onChange={(e) => setPrompt(e.target.value)} 
                                placeholder={t('vto_freeform_placeholder')} 
                                className="vto-input" 
                             />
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