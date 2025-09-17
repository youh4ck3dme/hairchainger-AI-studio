import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { blogPosts as staticBlogPosts } from '../constants';
import { NavigationIntent } from '../App';

interface BlogProps {
    onNavigate: (intent: NavigationIntent) => void;
}

interface BlogPostCardProps {
    id: string;
    onNavigate: (intent: NavigationIntent) => void;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ id, onNavigate }) => {
    const { t } = useTranslation();
    const title = t(`blog_${id}_title`);
    return (
        <div className="group relative flex flex-col rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-black/30 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <div className="p-6 flex flex-col flex-grow">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">{t(`blog_${id}_category`)}</p>
                <h3 className="text-xl font-serif font-semibold text-black dark:text-white mb-3 flex-grow">{title}</h3>
                <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 h-20 overflow-hidden">{t(`blog_${id}_excerpt`)}</p>
                <button onClick={() => onNavigate({ view: 'blogPost', postId: id })} className="inline-block mt-auto text-black dark:text-white font-bold group-hover:opacity-70 transition-colors text-left self-start">
                    {t('blogReadMore')}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 ml-1">&rarr;</span>
                </button>
            </div>
        </div>
    );
};

const SkeletonBlogPostCard: React.FC = () => {
    return (
        <div className="flex flex-col rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-black/30 animate-pulse">
            <div className="p-6 flex flex-col flex-grow">
                <div className="h-4 bg-gray-200 dark:bg-white/5 rounded w-1/3 mb-2"></div>
                <div className="space-y-2 mb-3 flex-grow">
                    <div className="h-6 bg-gray-200 dark:bg-white/5 rounded w-full"></div>
                    <div className="h-6 bg-gray-200 dark:bg-white/5 rounded w-3/4"></div>
                </div>
                <div className="space-y-2 mb-4 h-20">
                    <div className="h-4 bg-gray-200 dark:bg-white/5 rounded"></div>
                    <div className="h-4 bg-gray-200 dark:bg-white/5 rounded"></div>
                    <div className="h-4 bg-gray-200 dark:bg-white/5 rounded w-5/6"></div>
                </div>
                <div className="mt-auto h-5 bg-gray-200 dark:bg-white/5 rounded w-1/4 self-start"></div>
            </div>
        </div>
    );
};


const Blog: React.FC<BlogProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation<HTMLElement>();
    const [isLoading, setIsLoading] = useState(true);
    const [posts, setPosts] = useState<typeof staticBlogPosts>([]);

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
            className={`py-20 sm:py-32 bg-gray-50 dark:bg-black transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-black dark:text-white">{t('blogTitle')}</h2>
                    <p className="text-lg text-gray-700 dark:text-gray-300 mt-4 max-w-2xl mx-auto">{t('blogSubtitle')}</p>
                </div>
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children ${isVisible ? 'is-visible' : ''}`}>
                    {isLoading ? (
                         Array.from({ length: 3 }).map((_, index) => <SkeletonBlogPostCard key={index} />)
                    ) : (
                        posts.map((post) => (
                            <BlogPostCard key={post.id} {...post} onNavigate={onNavigate} />
                        ))
                    )}
                </div>
                <div className="text-center mt-16">
                     <button 
                        className="bg-black dark:bg-white text-white dark:text-black font-bold py-3 px-8 rounded-full text-lg uppercase tracking-wider hover:bg-gray-800 dark:hover:bg-gray-200 transform transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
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