import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { NavigationIntent } from '../App';

interface AboutProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
    const { t } = useTranslation();

    return (
        <div className="bg-white dark:bg-black min-h-screen flex items-center justify-center py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
                <h1 className="text-4xl md:text-6xl font-serif font-bold text-black dark:text-white mb-6">
                    {t('about_title')}
                </h1>
                <p className="text-lg md:text-xl text-gray-800 dark:text-gray-300 leading-relaxed mb-10">
                    {t('about_text')}
                </p>
                <button
                    onClick={() => onNavigate({ view: 'main', sectionId: 'footer'})}
                    className="bg-black dark:bg-white text-white dark:text-black font-bold py-3 px-8 rounded-full text-lg uppercase tracking-wider hover:bg-gray-800 dark:hover:bg-gray-200 hover:scale-105 transform transition-all duration-300 ease-in-out shadow-lg"
                >
                    {t('about_button')}
                </button>
            </div>
        </div>
    );
};

export default About;