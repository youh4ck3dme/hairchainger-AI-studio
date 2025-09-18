import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { NavigationIntent } from '../App';
import { teamMembers } from '../constants';
import { siteConfig } from '../config/siteConfig';

interface BookingProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const Booking: React.FC<BookingProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const [selectedStylist, setSelectedStylist] = useState<string>('anyone');
    const [selectedService, setSelectedService] = useState<'womens' | 'mens' | null>(null);

    const handleStylistSelect = (id: string) => {
        setSelectedStylist(id);
    };
    
    const StylistCard: React.FC<{ member: { id: string, name: string, image: string, titleId: string }, isSelected: boolean, onSelect: () => void }> = ({ member, isSelected, onSelect }) => (
        <button onClick={onSelect} className={`text-center group transition-all duration-300 ${isSelected ? 'transform scale-105' : 'opacity-70 hover:opacity-100'}`}>
            <div className={`relative w-full aspect-[4/5] rounded-lg overflow-hidden mb-4 shadow-lg transition-all duration-300 border-4 ${isSelected ? 'border-[var(--color-accent)]' : 'border-transparent'}`}>
                <img src={member.image} alt={member.name} loading="lazy" className="w-full h-full object-cover bg-gray-200 dark:bg-white/10 transition-transform duration-300 group-hover:scale-105" />
            </div>
            <h4 className="text-xl font-serif font-bold text-black dark:text-white">{member.name}</h4>
            {member.id !== 'anyone' && <p className="text-sm text-gray-500 dark:text-gray-400">{t(member.titleId)}</p>}
        </button>
    );

    return (
        <div className="bg-white dark:bg-black min-h-screen py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto animate-fade-in-up">
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-black dark:text-white mb-6">
                        {t('booking_title')}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
                        {t('booking_subtitle')}
                    </p>
                </div>
                
                <div className="space-y-16">
                    {/* Step 1: Service Type */}
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-center text-black dark:text-white mb-8">{t('booking_step1_title')}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                            <button 
                                onClick={() => setSelectedService('womens')}
                                className={`p-8 border-2 rounded-lg text-left transition-all duration-300 ${selectedService === 'womens' ? 'border-[var(--color-accent)] bg-gray-50 dark:bg-white/5' : 'border-gray-200 dark:border-gray-800 hover:border-[var(--color-accent)]'}`}
                            >
                                <h3 className="text-2xl font-serif font-bold text-black dark:text-white">{t('services_womens_tab')}</h3>
                            </button>
                             <button 
                                onClick={() => setSelectedService('mens')}
                                className={`p-8 border-2 rounded-lg text-left transition-all duration-300 ${selectedService === 'mens' ? 'border-[var(--color-accent)] bg-gray-50 dark:bg-white/5' : 'border-gray-200 dark:border-gray-800 hover:border-[var(--color-accent)]'}`}
                            >
                                <h3 className="text-2xl font-serif font-bold text-black dark:text-white">{t('services_mens_tab')}</h3>
                            </button>
                        </div>
                    </div>

                    {/* Step 2: Stylist */}
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-center text-black dark:text-white mb-8">{t('booking_step2_title')}</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            <StylistCard member={{id: 'anyone', name: t('booking_stylist_anyone'), image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/team-anyone.jpg', titleId: ''}} isSelected={selectedStylist === 'anyone'} onSelect={() => handleStylistSelect('anyone')} />
                            {teamMembers.map(member => (
                                <StylistCard key={member.id} member={member} isSelected={selectedStylist === member.id} onSelect={() => handleStylistSelect(member.id)} />
                            ))}
                        </div>
                    </div>
                    
                    {/* Step 3: Date and Time */}
                    <div>
                         <h2 className="text-3xl font-serif font-bold text-center text-black dark:text-white mb-8">{t('booking_step3_title')}</h2>
                         <div className="max-w-lg mx-auto grid grid-cols-1 gap-6">
                            <input 
                                type="datetime-local" 
                                className="w-full p-4 border-2 border-gray-200 dark:border-gray-800 rounded-lg bg-gray-50 dark:bg-white/5 focus:border-[var(--color-accent)] focus:ring-0 focus:outline-none transition-colors"
                            />
                            <div>
                                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('booking_notes_label')}</label>
                                <textarea 
                                    id="notes"
                                    rows={4}
                                    placeholder={t('booking_notes_placeholder')}
                                    className="w-full p-4 border-2 border-gray-200 dark:border-gray-800 rounded-lg bg-gray-50 dark:bg-white/5 focus:border-[var(--color-accent)] focus:ring-0 focus:outline-none transition-colors"
                                ></textarea>
                            </div>
                         </div>
                    </div>

                    {/* Step 4: Final Booking */}
                    <div className="text-center pt-8 border-t border-gray-200 dark:border-white/10">
                         <h2 className="text-3xl font-serif font-bold text-center text-black dark:text-white mb-8">{t('booking_step4_title')}</h2>
                        <a href={siteConfig.links.booking} target="_blank" rel="noopener noreferrer" className="btn-primary text-lg">
                           {t('booking_button_proceed')}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;