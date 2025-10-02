
import React, { useState, useEffect } from 'react';

// Import all components
import Header from './components/Header';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import AboutPapiGold from './components/AboutPapiGold';
import Services from './components/Services';
import VirtualTryOn from './components/VirtualTryOn';
import Blog from './components/Blog';
import VipClub from './components/VipClub';
import InstagramFeed from './components/InstagramFeed';
import Footer from './components/Footer';
import About from './components/About';
import Team from './components/Team';
import Booking from './components/Booking';
import BlogPostDetail from './components/BlogPostDetail';
import ProgressBar from './components/ProgressBar';
import Shop from './components/Shop';
import Cart from './components/Cart';
import FeaturedProducts from './components/FeaturedProducts';


// Import contexts
import { LanguageProvider } from './context/LanguageContext';
import { NotificationProvider } from './context/NotificationContext';
import { NotificationContainer } from './components/NotificationContainer';
import { CartProvider } from './context/CartContext';

export type NavigationIntent =
    | { view: 'main'; sectionId?: string }
    | { view: 'about' }
    | { view: 'team' }
    | { view: 'booking' }
    | { view: 'shop' }
    | { view: 'blogPost'; postId: string };

const App: React.FC = () => {
    const [navigationIntent, setNavigationIntent] = useState<NavigationIntent>({ view: 'main' });
    const [isLoading, setIsLoading] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleNavigate = (intent: NavigationIntent) => {
        setIsLoading(true);
        // Wait for progress bar animation before changing content
        setTimeout(() => {
            setNavigationIntent(intent);
            // Scroll to top on view change, but not for section links on the main page
            if (intent.view !== 'main' || !intent.sectionId) {
                window.scrollTo(0, 0);
            }
            setIsLoading(false);
        }, 500);
    };

    // Scroll to section on main view
    useEffect(() => {
        if (navigationIntent.view === 'main' && navigationIntent.sectionId) {
            // A short delay to allow the page to render before scrolling
            setTimeout(() => {
                const section = document.getElementById(navigationIntent.sectionId);
                if (section) {
                    const headerOffset = 80; // from Header component h-20
                    const elementPosition = section.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }, 100);
        }
    }, [navigationIntent]);

    const renderContent = () => {
        switch (navigationIntent.view) {
            case 'about':
                return <About onNavigate={handleNavigate} />;
            case 'team':
                return <Team onNavigate={handleNavigate} />;
            case 'booking':
                return <Booking onNavigate={handleNavigate} />;
            case 'shop':
                return <Shop />;
            case 'blogPost':
                return <BlogPostDetail postId={navigationIntent.postId} onNavigate={handleNavigate} />;
            case 'main':
            default:
                return (
                    <>
                        <Hero onNavigate={handleNavigate} />
                        <WhatWeDo />
                        <AboutPapiGold />
                        <Services />
                        <VirtualTryOn onNavigate={handleNavigate} />
                        <Blog onNavigate={handleNavigate} />
                        <VipClub />
                        <FeaturedProducts onNavigate={handleNavigate} />
                        <InstagramFeed />
                    </>
                );
        }
    };

    return (
        <LanguageProvider>
            <NotificationProvider>
                <CartProvider>
                    <div className={`min-h-screen ${isMenuOpen ? 'menu-open' : ''}`}>
                        <ProgressBar isLoading={isLoading} />
                        <Header onNavigate={handleNavigate} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
                        <div id="page-content">
                            <main className="pt-20"> {/* Add padding for fixed header */}
                                {renderContent()}
                            </main>
                            <Footer onNavigate={handleNavigate} />
                        </div>
                        <NotificationContainer />
                        <Cart />
                    </div>
                </CartProvider>
            </NotificationProvider>
        </LanguageProvider>
    );
};

export default App;