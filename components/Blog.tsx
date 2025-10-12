import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { blogPosts as staticBlogPosts } from '../constants';
import { NavigationIntent } from '../App';
import SectionHeader from './SectionHeader';

interface BlogProps {
    onNavigate: (intent: NavigationIntent) => void;
}

interface BlogPostCardProps {
    id: string;
    image: string;
    onNavigate: (intent: NavigationIntent) => void;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ id, image, onNavigate }) => {
    const { t } = useTranslation();
    const title = t(`blog_${id}_title`);
    return (
        <div className="group relative flex flex-col rounded-lg overflow-hidden border border-gray-800 bg-gray-900/50 backdrop-blur-sm shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
            <div className="aspect-[16/9] overflow-hidden">
                <img src={image} alt={title} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="p-8 flex flex-col flex-grow">
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-3">{t(`blog_${id}_category`)}</p>
                <h3 className="text-2xl font-serif font-bold text-white mb-4 flex-grow">{title}</h3>
                <p className="text-gray-300 text-base mb-6 h-24 overflow-hidden">{t(`blog_${id}_excerpt`)}</p>
                <button onClick={() => onNavigate({ view: 'blogPost', postId: id })} className="inline-block mt-auto text-white font-bold group-hover:text-[var(--color-accent)] transition-colors text-left self-start">
                    {t('blogReadMore')}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 ml-1">&rarr;</span>
                </button>
            </div>
        </div>
    );
};

const SkeletonBlogPostCard: React.FC = () => {
    return (
        <div className="flex flex-col rounded-lg overflow-hidden border border-gray-800 bg-gray-900/50">
            <div className="aspect-[16/9] skeleton-shimmer"></div>
            <div className="p-8 flex flex-col flex-grow">
                <div className="h-4 skeleton-shimmer rounded w-1/3 mb-3"></div>
                <div className="space-y-3 mb-4 flex-grow">
                    <div className="h-6 skeleton-shimmer rounded w-full"></div>
                    <div className="h-6 skeleton-shimmer rounded w-3/4"></div>
                </div>
                <div className="space-y-2 mb-6 h-24">
                    <div className="h-4 skeleton-shimmer rounded"></div>
                    <div className="h-4 skeleton-shimmer rounded"></div>
                    <div className="h-4 skeleton-shimmer rounded w-5/6"></div>
                </div>
                <div className="mt-auto h-5 skeleton-shimmer rounded w-1/4 self-start"></div>
            </div>
        </div>
    );
};


const Blog: React.FC<BlogProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation<HTMLElement>();
    const [isLoading, setIsLoading] = useState(true);
    const [posts, setPosts] = useState<(typeof staticBlogPosts)>([]);

    useEffect(() => {
        // Simulate an API call to fetch posts
        const timer = setTimeout(() => {
            setPosts(staticBlogPosts);
            setIsLoading(false);
        }, 1500); // A 1.5-second delay
        return () => clearTimeout(timer);
    }, []);

    return (
        <section 
            ref={ref}
            id="blog" 
            className={`min-h-screen flex flex-col items-center justify-center py-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title={t('blogTitle')} subtitle={t('blogSubtitle')} />
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children ${isVisible ? 'is-visible' : ''}`}>
                    {isLoading ? (
                         Array.from({ length: 3 }).map((_, index) => <SkeletonBlogPostCard key={index} />)
                    ) : (
                        posts.map((post) => (
                            <BlogPostCard key={post.id} {...post} onNavigate={onNavigate} />
                        ))
                    )}
                </div>
                <div className="text-center mt-20">
                     <button 
                        className="btn-primary text-base disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                        disabled
                        title={t('blogComingSoon')}
                     >
                        {t('blogViewAll')}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Blog;