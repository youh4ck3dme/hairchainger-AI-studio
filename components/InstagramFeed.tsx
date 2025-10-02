import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteConfig } from '../config/siteConfig';
import SectionHeader from './SectionHeader';

const InstagramFeed: React.FC = () => {
    const { t } = useTranslation();
    const { ref: gridRef, isVisible } = useScrollAnimation<HTMLDivElement>();

    // Simulated posts
    const posts = [
        { id: 1, src: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/instagram-1.jpg', alt: 'A woman with a stylish blonde haircut.' },
        { id: 2, src: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/instagram-2.jpg', alt: 'Close-up of a perfectly executed hair coloring.' },
        { id: 3, src: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/instagram-3.jpg', alt: 'A man with a sharp, modern haircut.' },
        { id: 4, src: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/instagram-4.jpg', alt: 'A creative and colorful hairstyle.' },
    ];

    const InstagramPost: React.FC<{ post: typeof posts[0] }> = ({ post }) => (
        <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="instagram-post">
            <img src={post.src} alt={post.alt} loading="lazy" />
            <div className="instagram-post-overlay">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664 4.771 4.919-4.919 1.266.058 1.644.07 4.85.07m0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.359 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.359-.2 6.78-2.618 6.98-6.98.058-1.281.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.2-4.359-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"></path>
                </svg>
            </div>
        </a>
    );

    return (
        <section 
            id="instagram-feed" 
            className="py-24 sm:py-32"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title={t('instagram_title')} />
                <div className="text-center -mt-10 mb-16">
                     <a 
                        href={siteConfig.socials.instagram} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-lg text-gray-600 hover:text-[var(--color-accent)] transition-colors"
                    >
                        {t('instagram_handle')}
                    </a>
                </div>
                <div ref={gridRef} className={`instagram-grid stagger-children ${isVisible ? 'is-visible' : ''}`}>
                    {posts.map(post => <InstagramPost key={post.id} post={post} />)}
                </div>
            </div>
        </section>
    );
};

export default InstagramFeed;