/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useRef } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { whatWeDoCards } from '../constants';

interface CardProps {
    data: typeof whatWeDoCards[0];
}

const Card: React.FC<CardProps> = ({ data }) => {
    const { t } = useTranslation();
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        cardRef.current.style.setProperty('--mouse-x', `${x}px`);
        cardRef.current.style.setProperty('--mouse-y', `${y}px`);
    };

    return (
        <div 
            ref={cardRef} 
            className="card"
            onMouseMove={handleMouseMove}
            role="group"
            aria-label={`${t(data.titleId)}: ${t(data.subtitleId)}`}
        >
            <div className="card-glow" aria-hidden="true"></div>
            <div className="card-content">
                <div className="card-icon" dangerouslySetInnerHTML={{ __html: data.icon }} aria-hidden="true"></div>
                <div>
                    <h3 className="card-title">{t(data.titleId)}</h3>
                    <p className="card-subtitle">{t(data.subtitleId)}</p>
                </div>
            </div>
        </div>
    );
};

const WhatWeDo: React.FC = () => {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation<HTMLElement>();

    return (
        <section 
            ref={ref}
            id="what-we-do" 
            className={`py-24 sm:py-32 bg-white dark:bg-black/95 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-black dark:text-white">{t('whatWeDoTitle')}</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">{t('whatWeDoSubtitle')}</p>
                </div>
                <div className={`card-container stagger-children ${isVisible ? 'is-visible' : ''}`}>
                    {whatWeDoCards.map((card) => (
                        <Card key={card.id} data={card} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhatWeDo;