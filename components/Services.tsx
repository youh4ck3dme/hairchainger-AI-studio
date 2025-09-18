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
                relative px-4 py-2 text-xl font-serif font-bold transition-colors duration-300
                ${activeTab === tabName 
                    ? 'text-black dark:text-white' 
                    : 'text-gray-400 dark:text-gray-500 hover:text-black dark:hover:text-white'
                }
            `}
        >
            {label}
            <span
              className={`absolute bottom-0 left-0 right-0 mx-auto h-0.5 bg-[var(--color-accent)] transform transition-transform duration-300 ${
                activeTab === tabName ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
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
            className={`py-24 sm:py-32 bg-gray-50 dark:bg-black transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-black dark:text-white">{t('servicesTitle')}</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">{t('servicesSubtitle')}</p>
                </div>

                <div className="flex justify-center items-center gap-8 mb-16">
                    <TabButton tabName="womens" label={t('services_womens_tab')} />
                    <TabButton tabName="mens" label={t('services_mens_tab')} />
                </div>

                <div className={`max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 stagger-children ${isVisible ? 'is-visible' : ''}`}>
                    {servicesToDisplay.map((category) => (
                        <div key={category.categoryId}>
                            <h3 className="text-3xl font-serif font-semibold text-black dark:text-white mb-8 border-b border-gray-300 dark:border-white/20 pb-4">
                                {t(`services_${category.categoryId}_title`)}
                            </h3>
                            <ul className="space-y-5">
                                {category.services.map((service) => (
                                    <li key={service.id} className="flex justify-between items-baseline text-gray-800 dark:text-gray-300">
                                        <span className="text-base font-medium">{t(`service_${service.id}_name`)}</span>
                                        <span className="text-lg font-bold text-black dark:text-white">{service.price.toFixed(2)} €</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {activeTab === 'womens' && (
                     <div className="text-center mt-20">
                        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-3xl mx-auto">
                           {t('services_disclaimer')}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Services;