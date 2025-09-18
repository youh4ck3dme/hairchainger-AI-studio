

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { hairstylesData } from '../constants';
import { editImageWithSofia, isAiAvailable } from '../services/geminiService';
import { useNotification } from '../hooks/useNotification';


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

const HairstyleCard: React.FC<{
    style: typeof hairstylesData[0];
    onSelect: () => void;
    isBusy: boolean;
    isSelected: boolean;
}> = ({ style, onSelect, isBusy, isSelected }) => {
    const { t } = useTranslation();
    return (
        <div className="group flex flex-col rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-black/30 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="relative flex items-center justify-center aspect-square p-4">
                 <h3 className={`text-3xl lg:text-4xl font-bold hairstyle-title hairstyle-title--${style.id}`}>
                    {t(`style_${style.id}_name`)}
                </h3>
            </div>
            <div className="p-4 flex flex-col flex-grow text-center">
                <div className="flex-grow">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 px-2">{t(style.descriptionId)}</p>
                </div>
                <button
                    onClick={onSelect}
                    disabled={isBusy}
                    className="w-full mt-4 bg-black dark:bg-white text-white dark:text-black font-semibold py-2 px-4 rounded-full text-sm uppercase tracking-wider hover:opacity-80 transition-opacity disabled:opacity-50 disabled:cursor-wait"
                >
                    {isSelected ? (
                        <div className="w-5 h-5 border-2 border-t-transparent border-current rounded-full animate-spin mx-auto"></div>
                    ) : (
                        t('vto_try')
                    )}
                </button>
            </div>
        </div>
    );
};


const VirtualTryOn: React.FC = () => {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation<HTMLElement>();
    const { addNotification } = useNotification();

    const [userImage, setUserImage] = useState<string | null>(null);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [isCameraOn, setIsCameraOn] = useState(false);
    const [isCameraReady, setIsCameraReady] = useState(false);
    const [selectedHairstyleId, setSelectedHairstyleId] = useState<string | null>(null);

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        let timer: ReturnType<typeof setInterval>;
        if (isLoading) {
            const messages = [
                t('vto_loading1'),
                t('vto_loading2'),
                t('vto_loading3'),
                t('vto_loading4'),
                t('vto_loading5'),
                t('vto_loading6'),
            ];
            let index = 0;
            setLoadingMessage(messages[index]);
            timer = setInterval(() => {
                index = (index + 1) % messages.length;
                setLoadingMessage(messages[index]);
            }, 3000);
        }
        return () => clearInterval(timer);
    }, [isLoading, t]);

    const stopCamera = useCallback(() => {
        setIsCameraOn(false);
        setIsCameraReady(false);
    }, []);

    const startCamera = () => {
        setUserImage(null);
        setGeneratedImage(null);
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

    const handleTryOn = async (prompt: string, styleId: string) => {
        if (!userImage) return;
        
        setSelectedHairstyleId(styleId);
        setIsLoading(true);
        setGeneratedImage(null);

        const base64Data = userImage.split(',')[1];
        const result = await editImageWithSofia(base64Data, prompt, 'image/jpeg');
        
        setIsLoading(false);
        setSelectedHairstyleId(null);
        
        if (result.data) {
            setGeneratedImage(`data:image/jpeg;base64,${result.data}`);
        } else if (result.error) {
            addNotification({ type: 'error', title: t('vto_error_title'), message: t(result.error) });
        }
    };
    
    const handleSelectStyle = (prompt: string, styleId: string) => {
        if (userImage) {
            handleTryOn(prompt, styleId);
        } else {
            startCamera();
        }
    };

    const handleStartOver = () => {
        setUserImage(null);
        setGeneratedImage(null);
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
             <section ref={ref} id="virtual-try-on" className={`py-24 sm:py-32 bg-white dark:bg-black/80 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-black dark:text-white">{t('vto_unavailable_title')}</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">{t('vto_unavailable_subtitle')}</p>
                </div>
            </section>
        );
    }
    
    const renderInteractiveArea = () => {
        if (isLoading) {
            return (
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-t-transparent border-[var(--color-accent)] rounded-full animate-spin mx-auto"></div>
                    <p className="mt-6 text-lg text-black dark:text-white">{loadingMessage}</p>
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
                        <button onClick={stopCamera} className="bg-gray-200 dark:bg-white/10 text-black dark:text-white font-bold py-3 px-8 rounded-full text-base uppercase tracking-wider hover:bg-gray-300 dark:hover:bg-white/20 transition-colors">{t('vto_button_cancel')}</button>
                    </div>
                </div>
            );
        }

        if (generatedImage && userImage) {
            return (
                 <div className="w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-10">
                        <div className="text-center animate-fade-in-up">
                            <h3 className="text-3xl font-serif font-bold mb-4 text-black dark:text-white">{t('vto_before')}</h3>
                            <img src={userImage} alt="Before" className="rounded-lg shadow-2xl mx-auto w-full max-w-md aspect-square object-cover" />
                        </div>
                        <div className="text-center animate-fade-in-up" style={{animationDelay: '200ms'}}>
                            <h3 className="text-3xl font-serif font-bold mb-4 text-black dark:text-white">{t('vto_after')}</h3>
                            <img src={generatedImage} alt="After" className="rounded-lg shadow-2xl mx-auto w-full max-w-md aspect-square object-cover" />
                        </div>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button onClick={handleSave} className="flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black font-bold py-2 px-6 rounded-full hover:opacity-80 transition-opacity"><SaveIcon className="w-5 h-5" /> {t('vto_button_save')}</button>
                        {navigator.share && <button onClick={handleShare} className="flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black font-bold py-2 px-6 rounded-full hover:opacity-80 transition-opacity"><ShareIcon className="w-5 h-5" /> {t('vto_button_share')}</button>}
                        <button onClick={handleStartOver} className="flex items-center gap-2 bg-gray-200 dark:bg-white/10 text-black dark:text-white font-bold py-2 px-6 rounded-full hover:opacity-80 transition-opacity"><StartOverIcon className="w-5 h-5" /> {t('vto_button_startOver')}</button>
                    </div>
                </div>
            );
        }

        if (userImage) {
             return (
                <div className="text-center">
                    <img src={userImage} alt="User snapshot" className="rounded-lg shadow-2xl mx-auto w-72 h-auto" />
                     <button onClick={() => startCamera()} className="mt-6 flex items-center justify-center mx-auto gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                        <RetakeIcon className="w-4 h-4" /> {t('vto_button_retake')}
                    </button>
                </div>
            )
        }

        return (
            <div className="text-center">
                <p className="text-lg text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">{t('vto_activateCameraPrompt')}</p>
                <button onClick={startCamera} className="mt-8 btn-primary text-base">
                    {t('vto_button_startCamera')}
                </button>
            </div>
        );
    };

    const renderCatalogTitle = () => {
        if (userImage && !generatedImage) {
            return t('vto_nowChooseStyle');
        }
        if (generatedImage) {
            return t('vto_tryAnotherStyle');
        }
        return t('vto_catalogTitle');
    };

    return (
        <section ref={ref} id="virtual-try-on" className={`py-24 sm:py-32 bg-gray-100 dark:bg-black/90 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-black dark:text-white">{t('vto_title')}</h2>
                    {!userImage && !isCameraOn && <p className="text-lg text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">{t('vto_subtitle')}</p>}
                </div>

                <div className="flex items-center justify-center min-h-[400px]">
                    {renderInteractiveArea()}
                </div>

                { !isCameraOn && !isLoading && (
                    <div className="mt-20 w-full">
                        <div className="text-center mb-12">
                            <h3 className="text-4xl font-serif font-bold text-black dark:text-white">{renderCatalogTitle()}</h3>
                        </div>
                        <div className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto stagger-children ${isVisible ? 'is-visible' : ''}`}>
                           {hairstylesData.map(style => (
                                <HairstyleCard
                                    key={style.id}
                                    style={style}
                                    onSelect={() => handleSelectStyle(style.prompt, style.id)}
                                    isBusy={isLoading || !!selectedHairstyleId}
                                    isSelected={selectedHairstyleId === style.id}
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