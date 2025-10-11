import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteConfig } from '../config/siteConfig';
import SectionHeader from './SectionHeader';
import { Icon } from './Icons';

const SkeletonInstagramPost: React.FC = () => (
    <div className="aspect-square skeleton-shimmer rounded-lg"></div>
);

const InstagramFeed: React.FC = () => {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation<HTMLElement>();
    const [isLoading, setIsLoading] = useState(true);

    // Simulated posts
    const posts = [
        { id: 1, src: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-ig-1.jpg', alt: 'Modelka s elegantným balayage účesom.' },
        { id: 2, src: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-ig-2.jpg', alt: 'Žena s moderným krátkym bob účesom.' },
        { id: 3, src: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-ig-3.jpg', alt: 'Muž so štýlovým a upraveným pánskym strihom.' },
        { id: 4, src: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-ig-4.jpg', alt: 'Detailný záber na elegantný spoločenský účes.' },
    ];
    
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1200); // Simulate loading
        return () => clearTimeout(timer);
    }, []);

    const InstagramPost: React.FC<{ post: typeof posts[0] }> = ({ post }) => (
        <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="instagram-post">
            <img src={post.src} alt={post.alt} loading="lazy" />
            <div className="instagram-post-overlay">
                <Icon id="instagram" className="w-8 h-8" />
            </div>
        </a>
    );

    return (
        <section 
            ref={ref}
            id="instagram-feed" 
            className={`min-h-screen flex flex-col items-center justify-center py-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title={t('instagram_title')} />
                <div className="text-center -mt-10 mb-16">
                     <a 
                        href={siteConfig.socials.instagram} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-lg text-gray-400 hover:text-[var(--color-accent)] transition-colors"
                    >
                        {t('instagram_handle')}
                    </a>
                </div>
                <div className={`instagram-grid stagger-children ${isVisible ? 'is-visible' : ''}`}>
                    {isLoading ? (
                        Array.from({ length: 4 }).map((_, index) => <SkeletonInstagramPost key={index} />)
                    ) : (
                        posts.map(post => <InstagramPost key={post.id} post={post} />)
                    )}
                </div>
            </div>
        </section>
    );
};

export default InstagramFeed;