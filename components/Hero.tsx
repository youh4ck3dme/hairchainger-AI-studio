import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import ThreeDBackground from './ThreeDBackground';
import { siteConfig } from '../config/siteConfig';
import { NavigationIntent } from '../App';

interface HeroProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Trigger animation shortly after component mounts to ensure it's visible
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section
            id="home"
            className="relative h-screen flex flex-col items-center justify-center"
        >
            <div 
                className="absolute top-0 left-0 w-full h-full z-0 opacity-40"
                aria-hidden="true"
            >
                <ThreeDBackground particleCount={8000} />
            </div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className={`text-center stagger-children ${isVisible ? 'is-visible' : ''}`}>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase mb-4 text-white tracking-widest text-3d">
                            PAPI HAIR DESIGN
                        </h1>
                        <h2 className="text-xl md:text-2xl font-serif text-[var(--color-accent)] mb-8">
                            {t('heroSubtitle')}
                        </h2>
                        <p className="text-base text-gray-300 mb-6 leading-relaxed">
                            {t('heroMainText')}
                        </p>
                         <p className="text-base text-gray-300 mb-10 leading-relaxed">
                            {t('heroSecondaryText')}
                         </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button
                                onClick={() => window.open(siteConfig.links.booking, '_blank')}
                                className="btn-primary text-base w-full sm:w-auto"
                            >
                                {t('heroButton')}
                            </button>
                            <button
                                onClick={() => window.open(siteConfig.links.eshop, '_blank')}
                                className="btn-secondary text-base w-full sm:w-auto"
                            >
                                {t('heroButtonSecondary')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;