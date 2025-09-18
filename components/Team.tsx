
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { NavigationIntent } from '../App';
import { teamMembers } from '../constants';
import { TeamMember } from '../types';

interface TeamProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const TeamMemberCard: React.FC<{ member: TeamMember }> = ({ member }) => {
    const { t } = useTranslation();
    return (
        <div className="group flex flex-col items-center text-center">
            <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden mb-6 shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                <img src={member.image} alt={member.name} loading="lazy" className="w-full h-full object-cover bg-gray-200 dark:bg-white/10 transition-transform duration-300 group-hover:scale-105" />
            </div>
            <h3 className="text-3xl font-serif font-bold text-black dark:text-white">{member.name}</h3>
            <p className="text-sm font-semibold text-[var(--color-accent)] uppercase tracking-widest my-2">{t(member.titleId)}</p>
            <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">{t(member.bioId)}</p>
        </div>
    );
};


const Team: React.FC<TeamProps> = ({ onNavigate }) => {
    const { t } = useTranslation();

    return (
        <div className="bg-white dark:bg-black min-h-screen py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto animate-fade-in-up">
                <div className="text-center mb-20">
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-black dark:text-white mb-6">
                        {t('team_title')}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
                        {t('team_subtitle')}
                    </p>
                </div>
                
                <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16 stagger-children is-visible`}>
                    {teamMembers.map((member, index) => (
                        <div key={member.id} style={{ animationDelay: `${index * 150}ms`}}>
                             <TeamMemberCard member={member} />
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Team;