import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const AboutPapiGold: React.FC = () => {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation<HTMLElement>();

    return (
        <section
            ref={ref}
            id="about-papi-gold"
            className={`min-h-screen flex flex-col items-center justify-center py-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
                        {t('papiGoldTitle')}
                    </h2>
                    <p className="text-base text-gray-300 leading-relaxed">
                        {t('papiGoldText')}
                    </p>
                    <div className="mt-16">
                        <img 
                            src="https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/robert-papacun-portrait.jpg" 
                            alt="Róbert Papcun, zakladateľ Papi Hair Design" 
                            className="rounded-lg shadow-2xl mx-auto w-full max-w-sm border-4 border-gray-800"
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutPapiGold;