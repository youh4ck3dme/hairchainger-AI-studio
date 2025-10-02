import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useParallax } from '../hooks/useParallax';
import { siteConfig } from '../config/siteConfig';
import { NavigationIntent } from '../App';

interface HeroProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const { ref } = useParallax<HTMLDivElement>();

    return (
        <section
            id="home"
            className="relative bg-white pt-20"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="text-center md:text-left animate-fade-in-up">
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-serif mb-4 text-black tracking-tight">
                            {t('heroTitle')}
                        </h1>
                        <h2 className="text-xl md:text-2xl font-serif text-[var(--color-accent)] mb-8">
                            {t('heroSubtitle')}
                        </h2>
                        <p className="text-base text-gray-600 mb-6 leading-relaxed">
                            {t('heroMainText')}
                        </p>
                         <p className="text-base text-gray-600 mb-10 leading-relaxed">
                            {t('heroSecondaryText')}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                            <button
                                onClick={() => onNavigate({ view: 'booking' })}
                                className="btn-primary text-base w-full sm:w-auto"
                            >
                                {t('heroButton')}
                            </button>
                            <button
                                onClick={() => onNavigate({ view: 'shop' })}
                                className="btn-secondary text-base w-full sm:w-auto"
                            >
                                {t('heroButtonSecondary')}
                            </button>
                        </div>
                    </div>
                    <div ref={ref} className="relative h-96 md:h-auto md:aspect-[4/5] animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                        <div className="absolute inset-0 bg-cover bg-center rounded-lg shadow-2xl" style={{ backgroundImage: `url(${siteConfig.hero.backgroundUrl}?${siteConfig.hero.cacheBustVersion})`}}>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;