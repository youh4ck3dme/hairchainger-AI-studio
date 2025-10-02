import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useNotification } from '../hooks/useNotification';

// FIX: Replaced JSX.Element with React.ReactNode to resolve namespace error.
const VipBenefit: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="vip-benefit">
        <div className="vip-benefit-icon-wrapper">
            {icon}
        </div>
        <div>
            <h4 className="vip-benefit-title">{title}</h4>
            <p className="vip-benefit-description">{description}</p>
        </div>
    </div>
);

const VipClub: React.FC = () => {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation<HTMLElement>();
    const { addNotification } = useNotification();
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const benefits = [
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
            title: t('vip_benefit1_title'),
            description: t('vip_benefit1_desc')
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0c-.454-.303-.977-.454-1.5-.454V8.546c.523 0 1.046-.151 1.5-.454a2.704 2.704 0 013 0 2.704 2.704 0 003 0 2.704 2.704 0 013 0 2.704 2.704 0 003 0c.454.303.977.454 1.5.454v7z" /></svg>,
            title: t('vip_benefit2_title'),
            description: t('vip_benefit2_desc')
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
            title: t('vip_benefit3_title'),
            description: t('vip_benefit3_desc')
        }
    ];
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
            addNotification({
                type: 'error',
                title: t('vip_notification_error_title'),
                message: t('vip_notification_error_message'),
            });
            return;
        }
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            addNotification({
                type: 'success',
                title: t('vip_notification_success_title'),
                message: t('vip_notification_success_message'),
            });
            setEmail('');
            setIsSubmitting(false);
        }, 1000);
    };

    return (
        <section
            ref={ref}
            id="vip-club"
            className={`vip-club-section transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
                    <div className={`stagger-children ${isVisible ? 'is-visible' : ''}`}>
                        <h2 className="text-5xl md:text-6xl font-serif font-bold text-black mb-6">
                            {t('vip_title')}
                        </h2>
                        <p className="text-lg text-gray-700 mb-10">
                            {t('vip_subtitle')}
                        </p>
                        <div className="space-y-8">
                            {benefits.map(b => <VipBenefit key={b.title} {...b} />)}
                        </div>
                    </div>
                    <div className={`stagger-children ${isVisible ? 'is-visible' : ''}`} style={{animationDelay: '300ms'}}>
                        <form onSubmit={handleSubmit} className="vip-form" noValidate>
                           <h3 className="text-2xl font-serif font-bold text-black mb-6 text-center">
                               {t('vip_form_title')}
                           </h3>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder={t('vip_form_placeholder')}
                                className="vip-form-input"
                                required
                                aria-label="Email address for VIP club"
                            />
                            <button type="submit" className="vip-form-button" disabled={isSubmitting}>
                                {isSubmitting ? (
                                    <div className="w-5 h-5 border-2 border-t-transparent border-current rounded-full animate-spin"></div>
                                ) : (
                                    t('vip_form_button')
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VipClub;