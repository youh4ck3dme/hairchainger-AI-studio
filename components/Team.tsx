import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { NavigationIntent } from '../App';
import { teamMembers } from '../constants';
import { TeamMember } from '../types';
import SectionHeader from './SectionHeader';

interface TeamProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const SkeletonTeamMemberCard: React.FC = () => (
    <div className="flex flex-col items-center text-center">
        <div className="relative w-full aspect-[4/5] rounded-lg skeleton-shimmer mb-6"></div>
        <div className="h-8 skeleton-shimmer rounded w-3/4 mb-2"></div>
        <div className="h-4 skeleton-shimmer rounded w-1/2 mb-4"></div>
        <div className="space-y-2 w-full">
            <div className="h-4 skeleton-shimmer rounded"></div>
            <div className="h-4 skeleton-shimmer rounded"></div>
            <div className="h-4 skeleton-shimmer rounded w-5/6 mx-auto"></div>
        </div>
    </div>
);

const TeamMemberCard: React.FC<{ member: TeamMember }> = ({ member }) => {
    const { t } = useTranslation();
    return (
        <div className="group flex flex-col items-center text-center">
            <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden mb-6 shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                <img src={member.image} alt={member.name} loading="lazy" className="w-full h-full object-cover bg-gray-700 transition-transform duration-300 group-hover:scale-105" />
            </div>
            <h3 className="text-3xl font-serif font-bold text-white">{member.name}</h3>
            <p className="text-sm font-semibold text-[var(--color-accent)] uppercase tracking-widest my-2">{t(member.titleId)}</p>
            <p className="text-gray-400 text-base leading-relaxed">{t(member.bioId)}</p>
        </div>
    );
};


const Team: React.FC<TeamProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const [isLoading, setIsLoading] = useState(true);
    
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto animate-fade-in-up">
                <SectionHeader title={t('team_title')} subtitle={t('team_subtitle')} />
                
                <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16 ${!isLoading ? 'stagger-children is-visible' : ''}`}>
                    {isLoading ? (
                        Array.from({ length: 3 }).map((_, index) => <SkeletonTeamMemberCard key={index} />)
                    ) : (
                        teamMembers.map((member, index) => (
                            <div key={member.id} style={{ animationDelay: `${index * 150}ms`}}>
                                 <TeamMemberCard member={member} />
                            </div>
                        ))
                    )}
                </div>

            </div>
        </div>
    );
};

export default Team;