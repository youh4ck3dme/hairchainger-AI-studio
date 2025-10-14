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
import Checkout from './components/Checkout';
import Contact from './components/Contact';
import AdminPanel from './components/AdminPanel';
import AdminLogin from './components/AdminLogin';
import MetaUpdater from './components/MetaUpdater';
import ElegantLinesEntry from './components/ElegantLinesEntry';
import FlowingParticlesBackground from './components/FlowingParticlesBackground';
import OnboardingGuide from './components/OnboardingGuide'; // Import the new component


// Import contexts and providers
import { AppContextProvider } from './context/AppContext'; // Refactored provider
import { NotificationContainer } from './components/NotificationContainer';
import { useProfileNotifications } from './context/ProfileNotificationContext';
import { useAuth } from './context/AuthContext';
import { useTranslation } from './hooks/useTranslation';
import { checkAndTriggerNotifications } from './services/notificationService';
import { blogPosts } from './constants';


export type NavigationIntent =
    | { view: 'main'; sectionId?: string }
    | { view: 'about' }
    | { view: 'team' }
    | { view: 'booking' }
    | { view: 'shop' }
    | { view: 'profile' }
    | { view: 'checkout' }
    | { view: 'contact' }
    | { view: 'admin' }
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

const getPageMetadata = (intent: NavigationIntent, t: (key: string) => string) => {
    const defaultTitle = 'Papi Hair Design | Luxusné Kaderníctvo Košice';
    const defaultDescription = t('meta_description_default');
    const defaultKeywords = t('meta_keywords_default');

    switch (intent.view) {
        case 'about':
            return { title: `${t('nav_about')} | Papi Hair Design`, description: t('about_text').substring(0, 160).replace(/\s\S*$/, '...'), keywords: `${t('nav_about')}, ${t('about_title')}, ${defaultKeywords}` };
        case 'team':
            return { title: `${t('team_title')} | Papi Hair Design`, description: t('team_subtitle'), keywords: `${t('team_title')}, stylisti, ${defaultKeywords}` };
        case 'booking':
            return { title: `${t('booking_title')} | Papi Hair Design`, description: t('booking_subtitle'), keywords: `online booking, ${t('navBooking')}, ${defaultKeywords}` };
        case 'shop':
            return { title: `${t('shop_title')} | Papi Hair Design`, description: t('shop_subtitle'), keywords: `e-shop, vlasová kozmetika, ${defaultKeywords}` };
        case 'profile':
            return { title: `${t('profile_title')} | Papi Hair Design`, description: t('meta_description_profile'), keywords: `profil, história, VIP, ${defaultKeywords}` };
        case 'checkout':
            return { title: `${t('checkout_title')} | Papi Hair Design`, description: t('checkout_subtitle'), keywords: `pokladňa, nákup, ${defaultKeywords}` };
        case 'contact':
            return { title: `${t('contact_title')} | Papi Hair Design`, description: t('contact_subtitle'), keywords: `kontakt, adresa, ${defaultKeywords}` };
        case 'admin':
            return { title: `Admin | Papi Hair Design`, description: `Administračný panel pre Papi Hair Design.`, keywords: `admin` };
        case 'blogPost':
            if (blogPosts.some(p => p.id === intent.postId)) {
                const postTitle = t(`blog_${intent.postId}_title`);
                const postExcerpt = t(`blog_${intent.postId}_excerpt`);
                return { title: `${postTitle} | Papi Hair Design`, description: postExcerpt, keywords: `${postTitle}, blog, ${defaultKeywords}` };
            }
            return { title: defaultTitle, description: defaultDescription, keywords: defaultKeywords }; // Fallback for invalid post ID
        case 'main':
        default:
            if (intent.sectionId) {
                const sectionTitleMap: { [key: string]: string } = {
                    'services': t('navServices'), 'virtual-try-on': t('vto_title'),
                    'blog': t('blogTitle'), 'vip-club': t('vip_title'),
                    'featured-products': t('featuredProducts_title'), 'instagram-feed': t('instagram_title'),
                    'what-we-do': t('whatWeDoTitle'), 'about-papi-gold': t('papiGoldTitle'),
                };
                const sectionTitle = sectionTitleMap[intent.sectionId] || intent.sectionId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                
                return { title: `${sectionTitle} | Papi Hair Design`, description: defaultDescription, keywords: `${sectionTitle}, ${defaultKeywords}` };
            }
            return { title: defaultTitle, description: defaultDescription, keywords: defaultKeywords };
    }
};


const AppContent: React.FC = () => {
    const { isAuthenticated } = useAuth();
    const { t } = useTranslation();
    const [isShowingEntry, setIsShowingEntry] = useState(true);
    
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
            case 'contact': return { view: 'contact' };
            case 'admin': return { view: 'admin' };
            case 'blogPost':
                if (param) return { view: 'blogPost', postId: param };
                return { view: 'main', sectionId: 'blog' }; // Fallback to blog section
            default:
                // This handles empty hash ('') or section IDs ('services')
                return { view: 'main', sectionId: path || undefined };
        }
    };

    const [navigationIntent, setNavigationIntent] = useState<NavigationIntent>(getIntentFromHash());
    const [isLoading, setIsLoading] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [metadata, setMetadata] = useState({
        title: 'Papi Hair Design | Luxusné Kaderníctvo Košice',
        description: t('meta_description_default'),
        keywords: t('meta_keywords_default')
    });
    
    useEffect(() => {
        const handleHashChange = () => {
            setIsLoading(true);
            const intent = getIntentFromHash();
            setNavigationIntent(intent);
            setMetadata(getPageMetadata(intent, t));
            setTimeout(() => {
                setIsLoading(false);
            }, 300);
        };

        window.addEventListener('hashchange', handleHashChange);
        handleHashChange(); // Initial load

        return () => window.removeEventListener('hashchange', handleHashChange);
    }, [t]);

    const handleNavigate = (intent: NavigationIntent) => {
        let newHash = '';
        switch (intent.view) {
            case 'main':
                newHash = intent.sectionId || '';
                break;
            case 'blogPost':
                newHash = `blogPost/${intent.postId}`;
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
    
    const handleEnter = () => {
        setIsShowingEntry(false);
        // Explicitly navigate to the main page to override any initial hash like #checkout
        handleNavigate({ view: 'main' });
    };

    const renderMainApp = () => (
        <div className={`min-h-screen ${isMenuOpen ? 'menu-open' : ''}`} id="page-content">
            <ProgressBar isLoading={isLoading} />
            <Header onNavigate={handleNavigate} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
            <main className="pt-20">
                {renderContent()}
            </main>
            <Footer onNavigate={handleNavigate} />
            <Cart />
            <NotificationContainer />
            <ChatAssistant onNavigate={handleNavigate} />
            <OnboardingGuide onNavigate={handleNavigate} />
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
            case 'contact': return <Contact onNavigate={handleNavigate} />;
            case 'admin': return isAuthenticated ? <AdminPanel /> : <AdminLogin />;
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

    if (isShowingEntry) {
        return <ElegantLinesEntry onEnter={handleEnter} />;
    }

    return (
        <>
            <MetaUpdater title={metadata.title} description={metadata.description} keywords={metadata.keywords} />
            <FlowingParticlesBackground />
            <NotificationTrigger />
            {renderMainApp()}
        </>
    );
};


const App: React.FC = () => {
    return (
        <AppContextProvider>
            <AppContent />
        </AppContextProvider>
    );
};

export default App;