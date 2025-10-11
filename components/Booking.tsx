import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { NavigationIntent } from '../App';
import { teamMembers } from '../constants';
import { siteConfig } from '../config/siteConfig';
import SectionHeader from './SectionHeader';

interface BookingProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const SkeletonStylistCard: React.FC = () => (
    <div className="text-center">
        <div className="w-full aspect-[4/5] rounded-lg skeleton-shimmer mb-4"></div>
        <div className="h-6 skeleton-shimmer rounded w-3/4 mx-auto mb-2"></div>
        <div className="h-4 skeleton-shimmer rounded w-1/2 mx-auto"></div>
    </div>
);

const Booking: React.FC<BookingProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const [selectedStylist, setSelectedStylist] = useState<string>('anyone');
    const [selectedService, setSelectedService] = useState<'womens' | 'mens' | null>(null);
    const [dateTime, setDateTime] = useState('');
    const [notes, setNotes] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 700);
        return () => clearTimeout(timer);
    }, []);

    const handleStylistSelect = (id: string) => {
        setSelectedStylist(id);
    };
    
    const StylistCard: React.FC<{ member: { id: string, name: string, image: string, titleId: string }, isSelected: boolean, onSelect: () => void }> = ({ member, isSelected, onSelect }) => (
        <button onClick={onSelect} className={`text-center group transition-all duration-300 ${isSelected ? 'transform scale-105' : 'opacity-70 hover:opacity-100'}`}>
            <div className={`relative w-full aspect-[4/5] rounded-lg overflow-hidden mb-4 shadow-lg transition-all duration-300 border-4 ${isSelected ? 'border-[var(--color-accent)]' : 'border-transparent'}`}>
                <img src={member.image} alt={member.name} loading="lazy" className="w-full h-full object-cover bg-gray-700 transition-transform duration-300 group-hover:scale-105" />
            </div>
            <h4 className="text-xl font-serif font-bold text-white">{member.name}</h4>
            {member.id !== 'anyone' && <p className="text-sm text-gray-400">{t(member.titleId)}</p>}
        </button>
    );

    const isBookingReady = !!selectedService;

    const generateBookingLink = () => {
        if (!isBookingReady) return '#';
        
        const url = new URL(siteConfig.links.booking);
        url.searchParams.append('service_type', selectedService!);
        url.searchParams.append('stylist', selectedStylist);
        if (dateTime) {
            url.searchParams.append('datetime', dateTime);
        }
        if (notes) {
            url.searchParams.append('notes', notes);
        }
        return url.toString();
    };

    return (
        <div className="min-h-screen py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto animate-fade-in-up">
                <SectionHeader title={t('booking_title')} subtitle={t('booking_subtitle')} />
                
                <div className="space-y-16">
                    {/* Step 1: Service Type */}
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-center text-white mb-8">{t('booking_step1_title')}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                            <button 
                                onClick={() => setSelectedService('womens')}
                                className={`p-8 border-2 rounded-lg text-left transition-all duration-300 ${selectedService === 'womens' ? 'border-[var(--color-accent)] bg-gray-800/50' : 'border-gray-700 hover:border-[var(--color-accent)]'}`}
                            >
                                <h3 className="text-2xl font-serif font-bold text-white">{t('services_womens_tab')}</h3>
                            </button>
                             <button 
                                onClick={() => setSelectedService('mens')}
                                className={`p-8 border-2 rounded-lg text-left transition-all duration-300 ${selectedService === 'mens' ? 'border-[var(--color-accent)] bg-gray-800/50' : 'border-gray-700 hover:border-[var(--color-accent)]'}`}
                            >
                                <h3 className="text-2xl font-serif font-bold text-white">{t('services_mens_tab')}</h3>
                            </button>
                        </div>
                    </div>

                    {/* Step 2: Stylist */}
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-center text-white mb-8">{t('booking_step2_title')}</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                           {isLoading ? (
                                Array.from({ length: 4 }).map((_, index) => <SkeletonStylistCard key={index} />)
                            ) : (
                                <>
                                    <StylistCard member={{id: 'anyone', name: t('booking_stylist_anyone'), image: '/assets/papi-salon-interior.jpg', titleId: ''}} isSelected={selectedStylist === 'anyone'} onSelect={() => handleStylistSelect('anyone')} />
                                    {teamMembers.map(member => (
                                        <StylistCard key={member.id} member={member} isSelected={selectedStylist === member.id} onSelect={() => handleStylistSelect(member.id)} />
                                    ))}
                                </>
                            )}
                        </div>
                    </div>
                    
                    {/* Step 3: Date and Time */}
                    <div>
                         <h2 id="booking-step3-title" className="text-3xl font-serif font-bold text-center text-white mb-8">{t('booking_step3_title')}</h2>
                         <div className="max-w-lg mx-auto grid grid-cols-1 gap-6">
                            <input 
                                type="datetime-local" 
                                id="booking-datetime"
                                aria-labelledby="booking-step3-title"
                                value={dateTime}
                                onChange={(e) => setDateTime(e.target.value)}
                                className="w-full p-4 border-2 border-gray-700 rounded-lg bg-gray-800/50 text-white focus:border-[var(--color-accent)] focus:ring-0 focus:outline-none transition-colors"
                            />
                            <div>
                                <label htmlFor="notes" className="block text-sm font-medium text-gray-300 mb-2">{t('booking_notes_label')}</label>
                                <textarea 
                                    id="notes"
                                    name="notes"
                                    rows={4}
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    placeholder={t('booking_notes_placeholder')}
                                    className="w-full p-4 border-2 border-gray-700 rounded-lg bg-gray-800/50 text-white focus:border-[var(--color-accent)] focus:ring-0 focus:outline-none transition-colors"
                                ></textarea>
                            </div>
                         </div>
                    </div>

                    {/* Step 4: Final Booking */}
                    <div className="text-center pt-8 border-t border-gray-700">
                         <h2 className="text-3xl font-serif font-bold text-center text-white mb-8">{t('booking_step4_title')}</h2>
                        <a 
                           href={isBookingReady ? generateBookingLink() : undefined} 
                           target="_blank" 
                           rel="noopener noreferrer" 
                           className={`btn-primary text-lg ${!isBookingReady ? 'opacity-50 cursor-not-allowed' : ''}`}
                           onClick={(e) => !isBookingReady && e.preventDefault()}
                           aria-disabled={!isBookingReady}
                        >
                           {t('booking_button_proceed')}
                        </a>
                        {!isBookingReady && (
                            <p className="text-sm text-red-500 mt-4">{t('booking_select_service_first')}</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;