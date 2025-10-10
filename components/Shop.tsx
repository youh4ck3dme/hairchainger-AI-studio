import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { products } from '../constants';
import { ProductCard } from './ProductCard';
import SectionHeader from './SectionHeader';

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


const Shop: React.FC = () => {
    const { t } = useTranslation();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto animate-fade-in-up">
                <SectionHeader title={t('shop_title')} subtitle={t('shop_subtitle')} />
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {isLoading ? (
                        Array.from({ length: 4 }).map((_, index) => <SkeletonProductCard key={index} />)
                    ) : (
                        products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Shop;