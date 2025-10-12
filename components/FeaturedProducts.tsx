import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { products } from '../constants';
import { NavigationIntent } from '../App';
import SectionHeader from './SectionHeader';

interface FeaturedProductsProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const ProductSlideshow: React.FC = () => {
    const { t } = useTranslation();

    const getProductNameParts = (nameId: string) => {
        const name = t(nameId);
        const words = name.split(' ');
        if (words.length > 1) {
            return {
                main: words[0],
                span: words.slice(1).join(' ')
            };
        }
        return { main: name, span: '' };
    };

    return (
        <div className="slideshow-container">
            <div className="slideshow">
                {products.map((product, index) => {
                    const { main, span } = getProductNameParts(product.nameId);
                    return (
                        <div className="slide" style={{ '--i': index } as React.CSSProperties} key={product.id}>
                            <h2>
                                {main}
                                <span>{span}</span>
                            </h2>
                            <img src={product.image} alt={t(product.nameId)} loading="lazy" />
                        </div>
                    );
                })}
            </div>
        </div>
    );
};


const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation<HTMLElement>();

    return (
        <section
            ref={ref}
            id="featured-products"
            className={`min-h-screen flex flex-col items-center justify-center py-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title={t('featuredProducts_title')} subtitle={t('featuredProducts_subtitle')} />
                
                <ProductSlideshow />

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