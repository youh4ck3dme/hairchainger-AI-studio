import React, { useState, useEffect } from 'react';

// Import all components
import Header from './components/Header';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import AboutPapiGold from './components/AboutPapiGold';
import Services from './components/Services';
import VirtualTryOn from './components/VirtualTryOn';
import BlogPreview from './components/BlogPreview';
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
import Checkout from './components/Checkout';
import Starfield from './components/Starfield';
import BlogPage from './components/BlogPage';


// Import contexts
import { LanguageProvider } from './context/LanguageContext';
import { NotificationProvider } from './context/NotificationContext';
import { NotificationContainer } from './components/NotificationContainer';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { SavedLooksProvider } from './context/SavedLooksContext';
import { ChatProvider } from './context/ChatContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProfileNotificationProvider, useProfileNotifications } from './context/ProfileNotificationContext';
import { useAuth } from './context/AuthContext';
import { useTranslation } from './hooks/useTranslation';
import { checkAndTriggerNotifications } from './services/notificationService';


export type NavigationIntent =
    | { view: 'main'; sectionId?: string }
    | { view: 'about' }
    | { view: 'team' }
    | { view: 'booking' }
    | { view: 'shop' }
    | { view: 'profile' }
    | { view: 'checkout' }
    | { view: 'blog' }
    | { view: 'blogPost'; postId: string };

const NotificationTrigger: React.FC = () => {
    const { isAuthenticated } = useAuth();
    const { addProfileNotification } = useProfileNotifications();
    const { t } = useTranslation();

    useEffect(() => {
        if (isAuthenticated) {
            const alreadyChecked = sessionStorage.getItem('papi_notif_checked');
            if (!alreadyChecked) {
                checkAndTriggerNotifications({ addProfileNotification, t });
                sessionStorage.setItem('papi_notif_checked', 'true');
            }
        }
    }, [isAuthenticated, addProfileNotification, t]);

    return null; // This component doesn't render anything
};


const AppContent: React.FC = () => {
    // Helper to get the current view from the URL hash
    const getIntentFromHash = (): NavigationIntent => {
        const hash = window.location.hash.slice(1);
        const [path, param] = hash.split('/');

        switch (path) {
            case 'about': return { view: 'about' };
            case 'team': return { view: 'team' };
            case 'booking': return { view: 'booking' };
            case 'shop': return { view: 'shop' };
            case 'profile': return { view: 'profile' };
            case 'checkout': return { view: 'checkout' };
            case 'blog': return { view: 'blog' };
            case 'blogPost':
                if (param) return { view: 'blogPost', postId: param };
                return { view: 'blog' }; // Fallback to blog page
            default:
                // This handles empty hash ('') or section IDs ('services')
                return { view: 'main', sectionId: path || undefined };
        }
    };

    const [navigationIntent, setNavigationIntent] = useState<NavigationIntent>(getIntentFromHash());
    const [isLoading, setIsLoading] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    useEffect(() => {
        const handleHashChange = () => {
            setIsLoading(true);
            setNavigationIntent(getIntentFromHash());
            setTimeout(() => {
                setIsLoading(false);
            }, 300);
        };

        window.addEventListener('hashchange', handleHashChange);
        handleHashChange(); // Initial load

        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const handleNavigate = (intent: NavigationIntent) => {
        let newHash = '';
        switch (intent.view) {
            case 'main':
                newHash = intent.sectionId || '';
                break;
            case 'blogPost':
                newHash = `blogPost/${intent.postId}`;
                break;
            case 'blog':
                newHash = 'blog';
                break;
            default:
                newHash = intent.view;
        }
        
        const currentHash = window.location.hash.slice(1);
        
        if (currentHash !== newHash) {
             window.location.hash = newHash;
        } else {
            // If hash is the same, the hashchange event won't fire.
            // Manually handle actions like scrolling to top or to a section.
            if (intent.view === 'main' && intent.sectionId) {
                 scrollToSection(intent.sectionId);
            } else {
                 window.scrollTo(0, 0);
            }
        }
    };
    
    const scrollToSection = (sectionId: string) => {
         setTimeout(() => {
            const section = document.getElementById(sectionId);
            if (section) {
                const headerOffset = 80;
                const elementPosition = section.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        }, 100);
    }

    useEffect(() => {
        if (navigationIntent.view === 'main' && navigationIntent.sectionId) {
           scrollToSection(navigationIntent.sectionId);
        } else if (navigationIntent.view !== 'main') {
           window.scrollTo(0, 0);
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
            case 'checkout': return <Checkout onNavigate={handleNavigate} />;
            case 'blog': return <BlogPage onNavigate={handleNavigate} />;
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
                        <BlogPreview onNavigate={handleNavigate} />
                        <VipClub />
                        <FeaturedProducts onNavigate={handleNavigate} />
                        <InstagramFeed />
                    </>
                );
        }
    };

    return (
        <>
            <Starfield />
            <NotificationTrigger />
            {renderMainApp()}
        </>
    );
};


const App: React.FC = () => {
    return (
        <ThemeProvider>
            <LanguageProvider>
                <NotificationProvider>
                    <CartProvider>
                        <AuthProvider>
                            <SavedLooksProvider>
                                <ChatProvider>
                                    <ProfileNotificationProvider>
                                        <AppContent />
                                    </ProfileNotificationProvider>
                                </ChatProvider>
                            </SavedLooksProvider>
                        </AuthProvider>
                    </CartProvider>
                </NotificationProvider>
            </LanguageProvider>
        </ThemeProvider>
    );
};

export default App;