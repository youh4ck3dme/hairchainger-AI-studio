import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useParallax } from '../hooks/useParallax';

const heroBgImage = 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hero-background.jpg';

const Hero: React.FC = () => {
    const { t } = useTranslation();
    const { ref } = useParallax<HTMLDivElement>();

    return (
        <section
            id="home"
            className="relative flex items-center justify-center h-screen overflow-hidden"
        >
            <div
                ref={ref}
                className="absolute top-0 left-0 w-full h-[120%] bg-cover bg-center"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroBgImage})`,
                    top: '-10%', // Start slightly higher for parallax
                }}
            ></div>
            <div className="relative z-10 text-center px-4">
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold font-serif mb-6 animate-fade-in-down tracking-wider text-white [text-shadow:2px_2px_8px_rgba(0,0,0,0.7)]">
                    {t('heroTitle')}
                </h1>
                <p
                    className="text-lg md:text-xl max-w-3xl mx-auto text-gray-100 mb-10 animate-fade-in-up font-medium tracking-wide [text-shadow:1px_1px_4px_rgba(0,0,0,0.7)]"
                    style={{ animationDelay: '0.5s' }}
                >
                    {t('heroSubtitle')}
                </p>
                <a
                    href="https://services.bookio.com/papi-hair-design/widget?lang=sk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary animate-fade-in-up inline-block text-base"
                    style={{ animationDelay: '1s' }}
                >
                    {t('heroButton')}
                </a>
            </div>
        </section>
    );
};

export default Hero;