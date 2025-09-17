import React, { useState, useRef } from 'react';
import { womensServices, mensServices } from '../constants';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Services: React.FC = () => {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState<'womens' | 'mens'>('womens');
    const { ref: animationRef, isVisible } = useScrollAnimation<HTMLElement>();
    const sectionRef = useRef<HTMLElement>(null);

    const servicesToDisplay = activeTab === 'womens' ? womensServices : mensServices;
    
    const handleTabChange = (tabName: 'womens' | 'mens') => {
        setActiveTab(tabName);
        // Scroll to top of section for better UX on tab change
        if (sectionRef.current) {
             const headerOffset = 80; // h-20 = 5rem = 80px
             const elementPosition = sectionRef.current.getBoundingClientRect().top;
             const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
             window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
    }

    const TabButton: React.FC<{ tabName: 'womens' | 'mens', label: string }> = ({ tabName, label }) => (
        <button
            onClick={() => handleTabChange(tabName)}
            className={`
                px-6 py-3 text-lg font-bold uppercase tracking-wider rounded-full transition-all duration-300
                ${activeTab === tabName 
                    ? 'bg-black dark:bg-white text-white dark:text-black shadow-lg' 
                    : 'bg-transparent text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-black dark:hover:text-white'
                }
            `}
        >
            {label}
        </button>
    );

    return (
        <section 
            ref={(el) => {
                if(el) {
                    (animationRef as React.MutableRefObject<HTMLElement>).current = el;
                    sectionRef.current = el;
                }
            }}
            id="services" 
            className={`py-20 sm:py-32 bg-gray-50 dark:bg-black transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-black dark:text-white">{t('servicesTitle')}</h2>
                    <p className="text-lg text-gray-700 dark:text-gray-300 mt-4 max-w-2xl mx-auto">{t('servicesSubtitle')}</p>
                </div>

                <div className="flex justify-center items-center gap-4 mb-12">
                    <TabButton tabName="womens" label={t('services_womens_tab')} />
                    <TabButton tabName="mens" label={t('services_mens_tab')} />
                </div>

                <div className={`max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 stagger-children ${isVisible ? 'is-visible' : ''}`}>
                    {servicesToDisplay.map((category) => (
                        <div key={category.categoryId}>
                            <h3 className="text-2xl font-serif font-semibold text-black dark:text-white mb-6 border-b-2 border-black dark:border-white pb-2">
                                {t(`services_${category.categoryId}_title`)}
                            </h3>
                            <ul className="space-y-4">
                                {category.services.map((service) => (
                                    <li key={service.id} className="flex justify-between items-center text-gray-800 dark:text-gray-300">
                                        <span className="text-base">{t(`service_${service.id}_name`)}</span>
                                        <span className="text-lg font-bold text-black dark:text-white">{service.price.toFixed(2)} €</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {activeTab === 'womens' && (
                     <div className="text-center mt-16">
                        <p className="text-sm text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                           {t('services_disclaimer')}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Services;