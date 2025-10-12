import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { NavigationIntent } from '../App';
import { teamMembers, womensServices, mensServices } from '../constants';
import { siteConfig } from '../config/siteConfig';
import SectionHeader from './SectionHeader';

interface BookingProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const Booking: React.FC<BookingProps> = ({ onNavigate }) => {
    const { t } = useTranslation();

    const [serviceType, setServiceType] = useState<'womens' | 'mens' | null>(null);
    const [stylist, setStylist] = useState<string>('any');

    const handleProceed = () => {
        // In a real application, you might pass these selections as URL params
        // to the external booking site if it supports it.
        window.open(siteConfig.links.booking, '_blank', 'noopener,noreferrer');
    };

    const serviceCategories = serviceType === 'womens' ? womensServices : mensServices;

    return (
        <div className="min-h-screen py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto animate-fade-in-up">
                <SectionHeader title={t('booking_title')} subtitle={t('booking_subtitle')} />

                <div className="content-pane !p-8 md:!p-12 space-y-10">
                    {/* Step 1: Service Type */}
                    <div>
                        <h2 className="form-step-title">{t('booking_step1_title')}</h2>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => setServiceType('womens')}
                                className={`flex-1 booking-option-btn ${serviceType === 'womens' ? 'active' : ''}`}
                            >
                                {t('services_womens_tab')}
                            </button>
                            <button
                                onClick={() => setServiceType('mens')}
                                className={`flex-1 booking-option-btn ${serviceType === 'mens' ? 'active' : ''}`}
                            >
                                {t('services_mens_tab')}
                            </button>
                        </div>
                    </div>
                    
                    {/* Step 2: Stylist */}
                    <div className={`${!serviceType ? 'opacity-50' : ''} transition-opacity`}>
                        <h2 className="form-step-title">{t('booking_step2_title')}</h2>
                        <select
                            id="stylist"
                            name="stylist"
                            value={stylist}
                            onChange={(e) => setStylist(e.target.value)}
                            className="form-input"
                            disabled={!serviceType}
                        >
                            <option value="any">{t('booking_stylist_anyone')}</option>
                            {teamMembers.map(member => (
                                <option key={member.id} value={member.id}>{member.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Step 3: Date (Placeholder) */}
                    <div className={`${!serviceType ? 'opacity-50' : ''} transition-opacity`}>
                        <h2 className="form-step-title">{t('booking_step3_title')}</h2>
                         <input
                            type="date"
                            className="form-input"
                            disabled={!serviceType}
                        />
                    </div>

                     {/* Step 4: Notes */}
                    <div className={`${!serviceType ? 'opacity-50' : ''} transition-opacity`}>
                        <label htmlFor="notes" className="form-step-title">{t('booking_notes_label')}</label>
                         <textarea
                            id="notes"
                            name="notes"
                            rows={3}
                            placeholder={t('booking_notes_placeholder')}
                            className="form-input"
                            disabled={!serviceType}
                        />
                    </div>

                    {/* Final Step */}
                     <div>
                        <h2 className="form-step-title">{t('booking_step4_title')}</h2>
                        <button
                            onClick={handleProceed}
                            className="btn-primary w-full"
                            disabled={!serviceType}
                        >
                            {t('booking_button_proceed')}
                        </button>
                        {!serviceType && <p className="text-center text-sm text-yellow-400 mt-4">{t('booking_select_service_first')}</p>}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Booking;
