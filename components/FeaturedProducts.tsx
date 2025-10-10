import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { products } from '../constants';
import { ProductCard } from './ProductCard';
import { NavigationIntent } from '../App';
import SectionHeader from './SectionHeader';

interface FeaturedProductsProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const SkeletonProductCard: React.FC = () => (
    <div className="product-card">
        <div className="product-image-wrapper skeleton-shimmer"></div>
        <div className="p-6 flex flex-col flex-grow">
            <div className="h-6 skeleton-shimmer rounded w-3/4 mb-2"></div>
            <div className="space-y-2 flex-grow mb-4">
                <div className="h-4 skeleton-shimmer rounded"></div>
                <div className="h-4 skeleton-shimmer rounded w-5/6"></div>
            </div>
            <div className="flex justify-between items-center mt-auto">
                <div className="h-8 skeleton-shimmer rounded w-1/3"></div>
                <div className="h-8 bg-white/20 rounded-full w-24"></div>
            </div>
        </div>
    </div>
);


const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1400);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section
            id="featured-products"
            className="py-24 sm:py-32"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title={t('featuredProducts_title')} subtitle={t('featuredProducts_subtitle')} />
                <div ref={ref} className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 stagger-children ${isVisible ? 'is-visible' : ''}`}>
                    {isLoading ? (
                        Array.from({ length: 4 }).map((_, index) => <SkeletonProductCard key={index} />)
                    ) : (
                        products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    )}
                </div>
                <div className="text-center mt-20">
                    <button
                        onClick={() => onNavigate({ view: 'shop' })}
                        className="btn-primary text-base"
                    >
                        {t('featuredProducts_button')}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;