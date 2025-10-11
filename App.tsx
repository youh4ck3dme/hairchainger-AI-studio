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
import Profile from './components/Profile';
import ChatAssistant from './components/ChatAssistant';
import AdminLogin from './components/AdminLogin';
import AdminPanel from './components/AdminPanel';


// Import contexts
import { LanguageProvider } from './context/LanguageContext';
import { NotificationProvider } from './context/NotificationContext';
import { NotificationContainer } from './components/NotificationContainer';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SavedLooksProvider } from './context/SavedLooksContext';
import { ChatProvider } from './context/ChatContext';
import { AdminSettingsProvider } from './context/AdminSettingsContext';
import { ThemeProvider } from './context/ThemeContext';

export type NavigationIntent =
    | { view: 'main'; sectionId?: string }
    | { view: 'about' }
    | { view: 'team' }
    | { view: 'booking' }
    | { view: 'shop' }
    | { view: 'profile' }
    | { view: 'blogPost'; postId: string }
    | { view: 'admin' };

const AppContent: React.FC = () => {
    const { isAdmin } = useAuth();

    // Helper to get the current view from the URL hash
    const getIntentFromHash = (): NavigationIntent => {
        const hash = window.location.hash.slice(1); // Remove '#'
        switch (hash) {
            case 'about': return { view: 'about' };
            case 'team': return { view: 'team' };
            case 'booking': return { view: 'booking' };
            case 'shop': return { view: 'shop' };
            case 'profile': return { view: 'profile' };
            case 'admin': return { view: 'admin' };
            default: return { view: 'main' };
        }
    };

    const [navigationIntent, setNavigationIntent] = useState<NavigationIntent>(getIntentFromHash());
    const [isLoading, setIsLoading] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    useEffect(() => {
        const handleHashChange = () => {
            setNavigationIntent(getIntentFromHash());
        };

        window.addEventListener('hashchange', handleHashChange);
        // Initial check
        handleHashChange(); 

        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const handleNavigate = (intent: NavigationIntent) => {
        setIsLoading(true);
        
        let newHash = '';
        if (intent.view !== 'main' && intent.view !== 'blogPost') {
            newHash = intent.view;
        }
        
        // This is safe and will trigger the hashchange listener
        window.location.hash = newHash;
        
        setTimeout(() => {
            // The listener updates the view, but we set it here too
            // to pass complex state like sectionId or postId
            setNavigationIntent(intent);
            if (intent.view !== 'main' || !intent.sectionId) {
                window.scrollTo(0, 0);
            }
            setIsLoading(false);
        }, 500);
    };

    useEffect(() => {
        if (navigationIntent.view === 'main' && navigationIntent.sectionId) {
            setTimeout(() => {
                const section = document.getElementById(navigationIntent.sectionId);
                if (section) {
                    const headerOffset = 80;
                    const elementPosition = section.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
            }, 100);
        }
    }, [navigationIntent]);

    const renderMainApp = () => (
        <div className={`min-h-screen ${isMenuOpen ? 'menu-open' : ''}`}>
            <ProgressBar isLoading={isLoading} />
            <Header onNavigate={handleNavigate} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
            <main className="pt-20">
                {renderContent()}
            </main>
            <Footer onNavigate={handleNavigate} />
            <Cart />
            <NotificationContainer />
            <ChatAssistant onNavigate={handleNavigate} />
        </div>
    );

    const renderContent = () => {
        switch (navigationIntent.view) {
            case 'about': return <About onNavigate={handleNavigate} />;
            case 'team': return <Team onNavigate={handleNavigate} />;
            case 'booking': return <Booking onNavigate={handleNavigate} />;
            case 'shop': return <Shop />;
            case 'profile': return <Profile onNavigate={handleNavigate} />;
            case 'blogPost': return <BlogPostDetail postId={navigationIntent.postId} onNavigate={handleNavigate} />;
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

    if (navigationIntent.view === 'admin') {
        return (
            <div className="min-h-screen">
                <ProgressBar isLoading={isLoading} />
                {isAdmin ? <AdminPanel /> : <AdminLogin />}
                <NotificationContainer />
            </div>
        );
    }

    return renderMainApp();
};


const App: React.FC = () => {
    return (
        <ThemeProvider>
            <LanguageProvider>
                <NotificationProvider>
                    <CartProvider>
                        <AuthProvider>
                            <AdminSettingsProvider>
                                <SavedLooksProvider>
                                    <ChatProvider>
                                        <AppContent />
                                    </ChatProvider>
                                </SavedLooksProvider>
                            </AdminSettingsProvider>
                        </AuthProvider>
                    </CartProvider>
                </NotificationProvider>
            </LanguageProvider>
        </ThemeProvider>
    );
};

export default App;