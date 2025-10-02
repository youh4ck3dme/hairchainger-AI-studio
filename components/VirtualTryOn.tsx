import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { inspirationPromptsData, sosScenariosData, products, alterEgoPromptsData, hairchangerStyles } from '../constants';
import { editImageWithSofia, isAiAvailable } from '../services/geminiService';
import { useNotification } from '../hooks/useNotification';
import { useCart } from '../context/CartContext';
import { NavigationIntent } from '../App';
import { Product } from '../types';
import SectionHeader from './SectionHeader';


const CameraIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
        <circle cx="12" cy="13" r="4"></circle>
    </svg>
);

const RetakeIcon: React.FC<{className?: string}> = ({ className }) => (
     <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 2v6h6M21.5 22v-6h-6"/><path d="M22 11.5A10 10 0 0 0 3.5 12.5"/><path d="M2 12.5a10 10 0 0 0 18.5-1"/>
    </svg>
);

const SaveIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const ShareIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.368a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
    </svg>
);

const StartOverIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

const SparklesIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

type AiMode = 'timeMachine' | 'sos' | 'alterEgo' | 'hairchanger';

type SosScenario = typeof sosScenariosData[0];
type InspirationPrompt = typeof inspirationPromptsData[0];
type HairchangerStyle = typeof hairchangerStyles[0];

const InspirationCard: React.FC<{
    promptData: InspirationPrompt;
    onSelect: (prompt: string) => void;
    isBusy: boolean;
}> = ({ promptData, onSelect, isBusy }) => {
    const { t } = useTranslation();
    const promptText = t(promptData.promptId);
    return (
        <button
            onClick={() => onSelect(promptText)}
            disabled={isBusy}
            className="group relative rounded-lg overflow-hidden border border-gray-700 bg-black shadow-lg transition-all duration-300 hover:shadow-cyan-500/30 hover:border-cyan-400 hover:-translate-y-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            aria-label={`${t('vto_try')} ${t(promptData.titleId)}`}
        >
            <img src={promptData.image} alt={t(promptData.titleId)} className="w-full h-full object-cover absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-300" />
            <div className="relative p-6 flex flex-col justify-end h-48 text-left text-white bg-gradient-to-t from-black via-black/70 to-transparent">
                <h3 className="text-xl font-serif font-bold">{t(promptData.titleId)}</h3>
                <p className="text-sm text-gray-300 mt-1">{t(promptData.descriptionId)}</p>
            </div>
        </button>
    );
};

const SosCard: React.FC<{
    scenario: SosScenario;
    onSelect: (scenario: SosScenario) => void;
}> = ({ scenario, onSelect }) => {
    const { t } = useTranslation();
    return (
        <button 
            onClick={() => onSelect(scenario)}
            className="p-6 border-2 border-gray-700 bg-gray-800/50 rounded-lg text-left text-white hover:border-[var(--color-accent)] hover:bg-gray-800 transition-all duration-300 flex items-start gap-4"
        >
            <div className="flex-shrink-0 w-10 h-10 text-[var(--color-accent)]" dangerouslySetInnerHTML={{ __html: scenario.icon }} />
            <div>
                <h4 className="font-bold text-lg">{t(scenario.titleId)}</h4>
                <p className="text-sm text-gray-400">{t(scenario.descriptionId)}</p>
            </div>
        </button>
    )
};

const HairchangerCard: React.FC<{
    style: HairchangerStyle;
    onSelect: (style: HairchangerStyle) => void;
}> = ({ style, onSelect }) => (
    <button onClick={() => onSelect(style)} className="group relative rounded-lg overflow-hidden border border-gray-700 bg-black shadow-md transition-all duration-300 hover:shadow-yellow-400/30 hover:border-yellow-400 hover:-translate-y-1">
        <img src={style.image} alt={style.name} className="w-full h-auto aspect-square object-cover" />
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black via-black/80 to-transparent">
            <h4 className="text-white text-sm font-bold text-center truncate">{style.name}</h4>
        </div>
    </button>
);


const SosResultCta: React.FC<{
    scenario: SosScenario;
    onNavigate: (intent: NavigationIntent) => void;
}> = ({ scenario, onNavigate }) => {
    const { t } = useTranslation();
    const { addToCart } = useCart();
    const { addNotification } = useNotification();
    
    const relatedProducts = products.filter(p => scenario.relatedProductIds.includes(p.id));

    const handleAddToCart = (product: Product) => {
        addToCart(product);
        addNotification({
            type: 'success',
            title: t('notification_productAdded_title'),
            message: t('notification_productAdded_message').replace('{productName}', t(product.nameId)),
        });
    };

    return (
        <div className="mt-12 text-center max-w-3xl mx-auto p-8 bg-gray-800 border border-gray-700 rounded-lg animate-fade-in-up">
            <h3 className="text-3xl font-serif font-bold text-white mb-4">{t('vto_sos_solution_title')}</h3>
            <p className="text-gray-300 mb-8">{t(scenario.descriptionId)}</p>
            <button 
                onClick={() => onNavigate({ view: 'booking' })}
                className="btn-primary text-base mb-10"
            >
                {t('vto_sos_solution_book')}
            </button>

            {relatedProducts.length > 0 && (
                <div>
                    <h4 className="text-xl font-bold font-serif text-white uppercase tracking-wider mb-6 border-t border-gray-700 pt-8">{t('vto_sos_solution_products')}</h4>
                    <div className="flex flex-wrap justify-center gap-6">
                        {relatedProducts.map(product => (
                            <div key={product.id} className="bg-black p-4 rounded-lg flex flex-col sm:flex-row items-center gap-4 border border-gray-700 w-full max-w-sm">
                                <img src={product.image} alt={t(product.nameId)} className="w-20 h-20 object-cover rounded-md flex-shrink-0" />
                                <div className="text-left flex-grow">
                                    <h5 className="font-bold text-white">{t(product.nameId)}</h5>
                                    <p className="text-sm text-gray-400">{product.price.toFixed(2)} €</p>
                                </div>
                                <button onClick={() => handleAddToCart(product)} className="add-to-cart-button !bg-white !text-black hover:!bg-gray-300 w-full sm:w-auto">
                                    {t('shop_addToCart')}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};


const VirtualTryOn: React.FC<{onNavigate: (intent: NavigationIntent) => void}> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const { addNotification } = useNotification();

    const [activeMode, setActiveMode] = useState<AiMode>('hairchanger');
    const [userImage, setUserImage] = useState<string | null>(null);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [isCameraOn, setIsCameraOn] = useState(false);
    const [isCameraReady, setIsCameraReady] = useState(false);
    const [customPrompt, setCustomPrompt] = useState('');
    const [selectedSosScenario, setSelectedSosScenario] = useState<SosScenario | null>(null);
    const [hairchangerFilter, setHairchangerFilter] = useState<'all' | 'women' | 'men'>('all');

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        let timer: ReturnType<typeof setInterval>;
        if (isLoading) {
            const timeMachineMessages = [t('vto_loading1'), t('vto_loading2'), t('vto_loading3'), t('vto_loading4'), t('vto_loading5'), t('vto_loading6')];
            const sosMessages = [t('vto_loading_sos1'), t('vto_loading_sos2'), t('vto_loading_sos3'), t('vto_loading_sos4')];
            const messages = activeMode === 'sos' ? sosMessages : timeMachineMessages;

            let index = 0;
            setLoadingMessage(messages[index]);
            timer = setInterval(() => {
                index = (index + 1) % messages.length;
                setLoadingMessage(messages[index]);
            }, 3000);
        }
        return () => clearInterval(timer);
    }, [isLoading, t, activeMode]);

    const stopCamera = useCallback(() => {
        setIsCameraOn(false);
        setIsCameraReady(false);
    }, []);

    const startCamera = () => {
        setUserImage(null);
        setGeneratedImage(null);
        setCustomPrompt('');
        setSelectedSosScenario(null);
        setIsCameraReady(false);
        setIsCameraOn(true);
    };

    useEffect(() => {
        if (!isCameraOn) {
            return;
        }

        const videoElement = videoRef.current;
        if (!videoElement) {
            return;
        }

        let stream: MediaStream | null = null;

        const enableStream = async () => {
            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720, facingMode: 'user' } });
                videoElement.srcObject = stream;
                
                videoElement.oncanplay = () => {
                    setIsCameraReady(true);
                };
                
                await videoElement.play();
            } catch (err) {
                console.error("Camera error:", err);
                let errorMessage = 'vto_error_cameraAccess';
                if (err instanceof DOMException) {
                    if (err.name === "NotAllowedError") errorMessage = 'vto_error_cameraPermission';
                    else if (err.name === "NotFoundError" || err.name === "NotReadableError") errorMessage = 'vto_error_cameraStart';
                }
                addNotification({ type: 'error', title: t('vto_error_title'), message: t(errorMessage) });
                stopCamera();
            }
        };

        enableStream();

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            if (videoElement) {
                videoElement.srcObject = null;
                videoElement.oncanplay = null;
            }
        };
    }, [isCameraOn, addNotification, stopCamera, t]);
    
    const takeSnapshot = () => {
        if (videoRef.current && canvasRef.current && isCameraReady) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            if (context) {
                context.save();
                context.scale(-1, 1);
                context.drawImage(video, -canvas.width, 0, canvas.width, canvas.height);
                context.restore();
                const dataUrl = canvas.toDataURL('image/jpeg');
                setUserImage(dataUrl);
            }
            stopCamera();
        }
    };

    const handleGenerate = async (promptToUse: string) => {
        if (!userImage || !promptToUse) return;
        
        setIsLoading(true);
        setGeneratedImage(null);

        const base64Data = userImage.split(',')[1];
        const result = await editImageWithSofia(base64Data, promptToUse, 'image/jpeg');
        
        setIsLoading(false);
        
        if (result.data) {
            setGeneratedImage(`data:image/jpeg;base64,${result.data}`);
        } else if (result.error) {
            addNotification({ type: 'error', title: t('vto_error_title'), message: t(result.error) });
        }
    };
    
    const handleSelectInspiration = (prompt: string) => {
        setCustomPrompt(prompt);
        if (userImage) {
            const promptTextarea = document.getElementById('ai-prompt');
            promptTextarea?.focus();
        }
    };
    
    const handleSelectSosScenario = (scenario: SosScenario) => {
        setSelectedSosScenario(scenario);
        const prompt = t(scenario.promptId);
        handleGenerate(prompt);
    };

    const handleSelectHairchangerStyle = (style: HairchangerStyle) => {
        const prompt = `Give the person in the photo a hairstyle exactly like this: ${style.name}. Keep the person's face identical.`;
        handleGenerate(prompt);
    };

    const handleStartOver = () => {
        setUserImage(null);
        setGeneratedImage(null);
        setCustomPrompt('');
        setSelectedSosScenario(null);
        setIsLoading(false);
        stopCamera();
    };
    
    const handleSave = () => {
        if (generatedImage) {
            const link = document.createElement('a');
            link.href = generatedImage;
            link.download = 'papi-hair-design-try-on.jpeg';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    const handleShare = async () => {
        if (generatedImage) {
            try {
                const response = await fetch(generatedImage);
                const blob = await response.blob();
                const file = new File([blob], 'hairstyle.jpeg', { type: 'image/jpeg' });

                if (navigator.canShare && navigator.canShare({ files: [file] })) {
                    await navigator.share({
                        title: t('vto_shareTitle'),
                        text: t('vto_shareText'),
                        files: [file],
                    });
                } else {
                     addNotification({ type: 'error', title: t('vto_error_title'), message: t('vto_error_shareUnsupported') });
                }
            } catch (error) {
                console.error('Share failed:', error);
                if (!(error instanceof DOMException && error.name === 'AbortError')) {
                    addNotification({ type: 'error', title: t('vto_error_title'), message: t('vto_error_shareFailed') });
                }
            }
        }
    };


    if (!isAiAvailable) {
        return (
             <section id="virtual-try-on" className="py-24 sm:py-32 bg-gray-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <SectionHeader title={t('vto_unavailable_title')} subtitle={t('vto_unavailable_subtitle')} />
                </div>
            </section>
        );
    }
    
    const renderContentForMode = () => {
        if (isLoading) {
            return (
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-t-transparent border-[var(--color-accent)] rounded-full animate-spin mx-auto"></div>
                    <p className="mt-6 text-lg text-white">{loadingMessage}</p>
                </div>
            );
        }

        if (isCameraOn) {
            return (
                <div className="text-center w-full max-w-2xl mx-auto">
                    <div className="relative w-full aspect-video">
                        <video ref={videoRef} autoPlay playsInline muted className="rounded-lg shadow-2xl w-full h-full object-cover transform -scale-x-100"></video>
                        {!isCameraReady && (
                           <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
                               <div className="w-12 h-12 border-4 border-t-transparent border-white rounded-full animate-spin"></div>
                           </div>
                        )}
                    </div>
                    <div className="flex justify-center gap-4 mt-8">
                        <button onClick={takeSnapshot} disabled={!isCameraReady} className="btn-primary text-base"><CameraIcon className="w-6 h-6 inline-block mr-2" /> {t('vto_button_takeSnapshot')}</button>
                        <button onClick={stopCamera} className="bg-gray-700 text-white font-bold py-3 px-8 rounded-full text-base uppercase tracking-wider hover:bg-gray-600 transition-colors">{t('vto_button_cancel')}</button>
                    </div>
                </div>
            );
        }

        if (generatedImage && userImage) {
            return (
                 <div className="w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-10">
                        <div className="text-center animate-fade-in-up">
                            <h3 className="text-3xl font-serif font-bold mb-4 text-white">{t('vto_before')}</h3>
                            <img src={userImage} alt="Before" className="rounded-lg shadow-2xl mx-auto w-full max-w-md aspect-square object-cover" />
                        </div>
                        <div className="text-center animate-fade-in-up" style={{animationDelay: '200ms'}}>
                            <h3 className="text-3xl font-serif font-bold mb-4 text-white">{t('vto_after')}</h3>
                            <img src={generatedImage} alt="After" className="rounded-lg shadow-2xl mx-auto w-full max-w-md aspect-square object-cover" />
                        </div>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button onClick={handleSave} className="flex items-center gap-2 bg-white text-black font-bold py-2 px-6 rounded-full hover:opacity-80 transition-opacity"><SaveIcon className="w-5 h-5" /> {t('vto_button_save')}</button>
                        {navigator.share && <button onClick={handleShare} className="flex items-center gap-2 bg-white text-black font-bold py-2 px-6 rounded-full hover:opacity-80 transition-opacity"><ShareIcon className="w-5 h-5" /> {t('vto_button_share')}</button>}
                        <button onClick={handleStartOver} className="flex items-center gap-2 bg-gray-700 text-white font-bold py-2 px-6 rounded-full hover:opacity-80 transition-opacity"><StartOverIcon className="w-5 h-5" /> {t('vto_button_startOver')}</button>
                    </div>
                     {activeMode === 'sos' && selectedSosScenario && <SosResultCta scenario={selectedSosScenario} onNavigate={onNavigate} />}
                </div>
            );
        }
        
        if (userImage) {
            if (activeMode === 'timeMachine' || activeMode === 'alterEgo') {
                const inspirationData = activeMode === 'timeMachine' ? inspirationPromptsData : alterEgoPromptsData;
                 return (
                     <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
                        <div className="flex flex-col md:flex-row gap-8 w-full items-start mb-12">
                            <div className="flex-shrink-0 text-center w-full md:w-auto">
                                <img src={userImage} alt="User snapshot" className="rounded-lg shadow-2xl mx-auto w-48 h-48 object-cover border-2 border-gray-600" />
                                <button onClick={() => startCamera()} className="mt-4 flex items-center justify-center mx-auto gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                                    <RetakeIcon className="w-4 h-4" /> {t('vto_button_retake')}
                                </button>
                            </div>
                            <div className="w-full">
                                <label htmlFor="ai-prompt" className="block text-lg font-semibold text-white mb-3">{t('vto_nowChooseStyle')}</label>
                                <textarea
                                    id="ai-prompt"
                                    rows={4}
                                    value={customPrompt}
                                    onChange={(e) => setCustomPrompt(e.target.value)}
                                    placeholder={t('vto_prompt_placeholder')}
                                    className="w-full p-4 border-2 border-gray-600 rounded-lg bg-gray-800 text-white focus:border-[var(--color-accent)] focus:ring-0 focus:outline-none transition-colors"
                                />
                                <button onClick={() => handleGenerate(customPrompt)} disabled={!customPrompt || isLoading} className="mt-4 btn-primary text-base w-full md:w-auto flex items-center justify-center gap-2">
                                    <SparklesIcon className="w-5 h-5" />
                                    {t('vto_button_generate')}
                                </button>
                            </div>
                        </div>
                        
                        <div className="w-full mt-8">
                             <div className="text-center mb-8">
                                <h3 className="text-2xl font-serif font-bold text-white">{t('vto_catalogTitle')}</h3>
                            </div>
                            <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto`}>
                                {inspirationData.map(promptData => (
                                    <InspirationCard
                                        key={promptData.id}
                                        promptData={promptData}
                                        onSelect={handleSelectInspiration}
                                        isBusy={isLoading}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                );
            }

            if (activeMode === 'sos') {
                return (
                    <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
                         <div className="flex flex-col md:flex-row gap-8 w-full items-start mb-12">
                            <div className="flex-shrink-0 text-center w-full md:w-auto">
                                <img src={userImage} alt="User snapshot" className="rounded-lg shadow-2xl mx-auto w-48 h-48 object-cover border-2 border-gray-600" />
                                <button onClick={() => startCamera()} className="mt-4 flex items-center justify-center mx-auto gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                                    <RetakeIcon className="w-4 h-4" /> {t('vto_button_retake')}
                                </button>
                            </div>
                            <div className="w-full">
                                <h3 className="text-2xl font-serif font-bold text-white mb-6">{t('vto_sos_choose_problem')}</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {sosScenariosData.map(scenario => (
                                        <SosCard key={scenario.id} scenario={scenario} onSelect={handleSelectSosScenario} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            }
             if (activeMode === 'hairchanger') {
                const filteredStyles = hairchangerStyles.filter(style => 
                    hairchangerFilter === 'all' || style.category === hairchangerFilter
                );

                return (
                    <div className="w-full max-w-7xl mx-auto flex flex-col items-center">
                        <div className="text-center mb-10">
                            <img src={userImage} alt="User snapshot" className="rounded-lg shadow-2xl mx-auto w-40 h-40 object-cover border-2 border-gray-600" />
                            <button onClick={() => startCamera()} className="mt-4 flex items-center justify-center mx-auto gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                                <RetakeIcon className="w-4 h-4" /> {t('vto_button_retake')}
                            </button>
                        </div>

                        <h3 className="text-3xl font-serif font-bold text-white mb-4">{t('vto_hairchanger_catalog_title')}</h3>
                        
                        <div className="flex justify-center items-center gap-2 mb-8 bg-gray-800 p-1 rounded-full">
                            {(['all', 'women', 'men'] as const).map(filter => (
                                <button
                                    key={filter}
                                    onClick={() => setHairchangerFilter(filter)}
                                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors duration-200 ${hairchangerFilter === filter ? 'bg-[var(--color-accent)] text-black' : 'text-gray-300 hover:bg-gray-700'}`}
                                >
                                    {t(`vto_hairchanger_filter_${filter}`)}
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 w-full">
                            {filteredStyles.map(style => (
                                <HairchangerCard key={style.id} style={style} onSelect={handleSelectHairchangerStyle} />
                            ))}
                        </div>
                    </div>
                );
            }
        }
        
        // Initial state
        const modeConfig = {
            timeMachine: { title: 'vto_title', subtitle: 'vto_subtitle' },
            sos: { title: 'vto_sos_title', subtitle: 'vto_sos_subtitle' },
            alterEgo: { title: 'vto_alterego_title', subtitle: 'vto_alterego_subtitle' },
            hairchanger: { title: 'vto_hairchanger_title', subtitle: 'vto_hairchanger_subtitle' }
        };
        const currentConfig = modeConfig[activeMode];

        return (
            <div className="text-center">
                 <h3 className="text-4xl font-serif font-bold text-white">{t(currentConfig.title)}</h3>
                <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">{t(currentConfig.subtitle)}</p>
                <button onClick={startCamera} className="mt-8 btn-primary text-base">
                    {t('vto_button_startCamera')}
                </button>
            </div>
        );
    };
    
    const ModeButton: React.FC<{mode: AiMode, label: string}> = ({ mode, label }) => (
         <button 
            onClick={() => {
                if (!isLoading) {
                    setActiveMode(mode);
                    handleStartOver();
                }
            }}
            disabled={isLoading}
            className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors duration-300 relative disabled:opacity-50 ${
                activeMode === mode ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
        >
            {label}
            {activeMode === mode && (
                <span className="absolute bottom-[-2px] left-0 w-full h-0.5 bg-[var(--color-accent)]" />
            )}
        </button>
    )

    return (
        <section id="virtual-try-on" className="py-24 sm:py-32 bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title={t('vto_main_title')} subtitle={t('vto_main_subtitle')} />

                <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 mb-16 border-b border-gray-700 pb-4">
                    <ModeButton mode="hairchanger" label={t('vto_mode_hairchanger')} />
                    <ModeButton mode="timeMachine" label={t('vto_mode_timemachine')} />
                    <ModeButton mode="sos" label={t('vto_mode_sos')} />
                    <ModeButton mode="alterEgo" label={t('vto_mode_alterego')} />
                </div>

                <div className="flex items-center justify-center min-h-[400px]">
                    {renderContentForMode()}
                </div>
                 { generatedImage && (activeMode === 'timeMachine' || activeMode === 'alterEgo') && (
                    <div className="mt-20 w-full">
                        <div className="text-center mb-12">
                            <h3 className="text-4xl font-serif font-bold text-white">{t('vto_tryAnotherStyle')}</h3>
                        </div>
                        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto`}>
                           {(activeMode === 'timeMachine' ? inspirationPromptsData : alterEgoPromptsData).map(promptData => (
                                <InspirationCard
                                    key={promptData.id}
                                    promptData={promptData}
                                    onSelect={handleSelectInspiration}
                                    isBusy={isLoading}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
            <canvas ref={canvasRef} className="hidden"></canvas>
        </section>
    );
};

export default VirtualTryOn;