
import React, { useState, useEffect } from 'react';

// Import all components
import Header from './components/Header';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import Services from './components/Services';
import VirtualTryOn from './components/VirtualTryOn';
import Blog from './components/Blog';
import VipClub from './components/VipClub';
import Footer from './components/Footer';
import About from './components/About';
import Team from './components/Team';
import Booking from './components/Booking';
import BlogPostDetail from './components/BlogPostDetail';
import ProgressBar from './components/ProgressBar';

// Import contexts
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import { NotificationContainer } from './components/NotificationContainer';

// Import hooks and services for notifications
import { useNotification } from './hooks/useNotification';
import { onForegroundMessageListener } from './services/firebaseService';


export type NavigationIntent =
    | { view: 'main'; sectionId?: string }
    | { view: 'about' }
    | { view: 'team' }
    | { view: 'booking' }
    | { view: 'blogPost'; postId: string };

const AppContent: React.FC = () => {
    const [navigationIntent, setNavigationIntent] = useState<NavigationIntent>({ view: 'main' });
    const [isLoading, setIsLoading] = useState(false); // For page transitions
    const { addNotification } = useNotification();

    // Register the service worker after the app has mounted.
    useEffect(() => {
        if ('serviceWorker' in navigator) {
            // In a React app, the component's useEffect hook is a reliable point to register the service worker,
            // as the page is already loaded. The 'window.load' event is unnecessary and can cause timing issues.
            const swUrl = `${window.location.origin}/firebase-messaging-sw.js`;
            navigator.serviceWorker.register(swUrl)
            .then(registration => {
                console.log('Service Worker registered with scope:', registration.scope);
            })
            .catch(error => {
                console.error('Service Worker registration failed:', error);
            });
        }
    }, []); // Empty dependency array ensures this runs only once.

    // Listen for foreground FCM messages and display them as in-app notifications
    useEffect(() => {
        const unsubscribe = onForegroundMessageListener((payload) => {
            addNotification({
                type: 'info',
                title: payload.notification?.title || 'New Notification',
                message: payload.notification?.body || '',
            });
        });
        return () => unsubscribe();
    }, [addNotification]);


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
            case 'blogPost':
                return <BlogPostDetail postId={navigationIntent.postId} onNavigate={handleNavigate} />;
            case 'main':
            default:
                return (
                    <>
                        <Hero />
                        <WhatWeDo />
                        <Services />
                        <VirtualTryOn />
                        <Blog onNavigate={handleNavigate} />
                        <VipClub />
                    </>
                );
        }
    };

    return (
        <div className={`bg-white text-gray-800 dark:bg-black dark:text-gray-200 min-h-screen`}>
            <ProgressBar isLoading={isLoading} />
            <Header onNavigate={handleNavigate} />
            <main className="pt-20"> {/* Add padding for fixed header */}
                {renderContent()}
            </main>
            <Footer onNavigate={handleNavigate} />
            <NotificationContainer />
        </div>
    );
};


const App: React.FC = () => {
    return (
        <LanguageProvider>
            <ThemeProvider>
                <NotificationProvider>
                    <AppContent />
                </NotificationProvider>
            </ThemeProvider>
        </LanguageProvider>
    );
};


export default App;
