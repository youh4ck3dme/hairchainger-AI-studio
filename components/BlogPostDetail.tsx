import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { blogPosts } from '../constants';
import { NavigationIntent } from '../App';

interface BlogPostDetailProps {
    postId: string;
    onNavigate: (intent: NavigationIntent) => void;
}

const BlogPostDetail: React.FC<BlogPostDetailProps> = ({ postId, onNavigate }) => {
    const { t } = useTranslation();
    const post = blogPosts.find(p => p.id === postId);

    if (!post) {
        return (
            <div className="text-center py-40 min-h-screen flex flex-col items-center justify-center">
                <p className="text-xl text-black dark:text-white">Post not found.</p>
                <button onClick={() => onNavigate({ view: 'main', sectionId: 'blog' })} className="mt-6 text-black dark:text-white hover:underline font-bold">
                    {t('blog_backButton')}
                </button>
            </div>
        );
    }

    const title = t(`blog_${post.id}_title`);
    const category = t(`blog_${post.id}_category`);
    const content = t(`blog_${post.id}_content`);

    return (
        <div className="animate-fade-in-up py-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black">
            <div className="max-w-3xl mx-auto">
                <button onClick={() => onNavigate({ view: 'main', sectionId: 'blog' })} className="inline-flex items-center text-black dark:text-white hover:text-[var(--color-accent)] transition-colors mb-10 group font-bold">
                     <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1 mr-2">&larr;</span>
                    {t('blog_backButton')}
                </button>
                
                <article>
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-3">{category}</p>
                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-black dark:text-white mb-8 leading-tight">{title}</h1>
                    
                    <div 
                        className="prose prose-lg dark:prose-invert text-gray-800 dark:text-gray-300 max-w-none prose-p:leading-relaxed prose-headings:font-serif"
                        dangerouslySetInnerHTML={{ __html: content }}
                    >
                    </div>
                </article>
            </div>
        </div>
    );
};

export default BlogPostDetail;