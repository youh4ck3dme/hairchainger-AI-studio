import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { products } from '../constants';
import { ProductCard } from './ProductCard';
import { NavigationIntent } from '../App';
import SectionHeader from './SectionHeader';
import { SkeletonProductCard } from './skeletons/SkeletonProductCard';

interface FeaturedProductsProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation<HTMLElement>();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1400);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section
            ref={ref}
            id="featured-products"
            className={`min-h-screen flex flex-col items-center justify-center py-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title={t('featuredProducts_title')} subtitle={t('featuredProducts_subtitle')} />
                <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 stagger-children ${isVisible ? 'is-visible' : ''}`}>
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