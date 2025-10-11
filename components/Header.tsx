import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../context/LanguageContext';
import { NavigationIntent } from '../App';
import { siteConfig } from '../config/siteConfig';
import { Icon } from './Icons';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../hooks/useNotification';
import Logo from './Logo';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
    onNavigate: (intent: NavigationIntent) => void;
    isMenuOpen: boolean;
    setIsMenuOpen: (isOpen: boolean) => void;
}

const ThemeSwitcher: React.FC = () => {
    const { theme, setTheme } = useTheme();

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    // Preload moon icon if starting in light mode, sun if starting in dark
    useEffect(() => {
        // This is a simple way to hint to the browser. More complex preloading is possible.
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = theme === 'light' ? '/path/to/moon.svg' : '/path/to/sun.svg'; // Hypothetical paths
    }, [theme]);


    return (
        <button
            onClick={toggleTheme}
            className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            {theme === 'light' ? (
                 <Icon id="moon" className="w-6 h-6" />
            ) : (
                <Icon id="sun" className="w-6 h-6" />
            )}
        </button>
    );
};


const LanguageSwitcher: React.FC = () => {
    const { language, setLanguage } = useLanguage();

    const toggleLanguage = () => {
        const newLang = language === 'sk' ? 'en' : 'sk';
        setLanguage(newLang);
    };

    return (
        <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            aria-label={`Change language, current is ${language === 'sk' ? 'Slovak' : 'English'}`}
        >
            <Icon id="globe" className="w-5 h-5" />
            <span className="font-bold text-sm uppercase tracking-wider">
                <span className={language === 'en' ? 'text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}>EN</span>
                <span className="text-gray-400 dark:text-gray-600 mx-0.5">/</span>
                <span className={language === 'sk' ? 'text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}>SK</span>
            </span>
        </button>
    );
};

const Header: React.FC<HeaderProps> = ({ onNavigate, isMenuOpen, setIsMenuOpen }) => {
    const { t } = useTranslation();
    const { isAuthenticated, login } = useAuth();
    const { addNotification } = useNotification();
    const [scrolled, setScrolled] = useState(false);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const prevIsMenuOpenRef = useRef(isMenuOpen);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    useEffect(() => {
        if (!isMenuOpen) return;
        
        const menu = document.querySelector('#mobile-menu-content');
        if (!menu) return;

        const focusableElements = 'a[href], button:not([disabled])';
        const focusableContent = Array.from(menu.querySelectorAll<HTMLElement>(focusableElements));
        const firstFocusableElement = focusableContent[0];
        const lastFocusableElement = focusableContent[focusableContent.length - 1];
        
        if (!firstFocusableElement) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            let isTabPressed = e.key === 'Tab' || e.keyCode === 9;
            if (!isTabPressed) return;

            if (e.shiftKey) {
                if (document.activeElement === firstFocusableElement) {
                    lastFocusableElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusableElement) {
                    firstFocusableElement.focus();
                    e.preventDefault();
                }
            }
        };

        firstFocusableElement.focus();
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isMenuOpen]);

    useEffect(() => {
        if (prevIsMenuOpenRef.current && !isMenuOpen) {
            menuButtonRef.current?.focus();
        }
        prevIsMenuOpenRef.current = isMenuOpen;
    }, [isMenuOpen]);

    const navLinks: { label: string; intent?: NavigationIntent; href?: string }[] = [
        { label: t('navServices'), intent: { view: 'main', sectionId: 'services' } },
        { label: t('navEshop'), href: siteConfig.links.booking },
        { label: t('navVirtualTryOn'), intent: { view: 'main', sectionId: 'virtual-try-on' } },
        { label: t('navBlog'), intent: { view: 'main', sectionId: 'blog' } },
        { label: t('navBooking'), intent: { view: 'booking' } },
    ];
    
    const handleNavClick = (intent: NavigationIntent) => {
        onNavigate(intent);
        setIsMenuOpen(false);
    };
    
    const generateHref = (intent: NavigationIntent) => {
        if (intent.view === 'main' && intent.sectionId) {
            return `#${intent.sectionId}`;
        }
        return `/${intent.view}`;
    }

    const handleProfileClick = () => {
        if (!isAuthenticated) {
            login();
            addNotification({
                type: 'success',
                title: t('notification_login_success_title'),
                message: t('notification_login_success_message'),
            });
        }
        onNavigate({ view: 'profile' });
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-lg border-b ${scrolled ? 'bg-white/80 dark:bg-gray-950/80 border-gray-200 dark:border-gray-800 shadow-lg dark:shadow-2xl' : 'bg-transparent border-transparent'}`} aria-label="Main navigation">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <a 
                            href="#home"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate({ view: 'main' });
                            }}
                            className="flex items-center group cursor-pointer" 
                            aria-label="Papi Hair Design Home"
                        >
                            <Logo className="h-12 w-auto" />
                        </a>
                    </div>

                    <nav className="hidden md:flex md:items-center md:space-x-10" aria-label="Desktop menu">
                        {navLinks.map((link) => {
                            const isExternal = !!link.href;
                            return (
                                <a
                                    key={link.label}
                                    href={isExternal ? link.href : generateHref(link.intent!)}
                                    onClick={!isExternal ? (e) => {
                                        e.preventDefault();
                                        handleNavClick(link.intent!);
                                    } : undefined}
                                    {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-300 relative group text-sm font-medium uppercase tracking-wider"
                                >
                                    {link.label}
                                    <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-[var(--color-accent)] transition-all duration-300 group-hover:w-full"></span>
                                </a>
                            );
                        })}
                    </nav>

                    <div className="flex items-center gap-4">
                         <a
                            href="#home"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate({ view: 'main' });
                            }}
                            className="header-logo-right hidden sm:flex"
                            aria-label="Papi Hair Design Home"
                        >
                             <Logo alt="Papi Hair Design Icon" className="header-logo-right-img" />
                        </a>
                         <button onClick={handleProfileClick} className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors" aria-label={isAuthenticated ? t('profile_button_aria_view') : t('profile_button_aria_login')}>
                             <Icon id="user" className="w-6 h-6" />
                         </button>
                         <ThemeSwitcher />
                         <LanguageSwitcher />
                         
                        <div className="md:hidden">
                            <button 
                                ref={menuButtonRef}
                                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                                className="text-gray-900 dark:text-white hover:opacity-75" 
                                aria-expanded={isMenuOpen} 
                                aria-controls="mobile-menu" 
                                aria-label="Toggle mobile menu"
                            >
                                {isMenuOpen ? <Icon id="close" className="w-6 h-6" /> : <Icon id="menu" className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div 
                id="mobile-menu"
                className={`md:hidden absolute top-20 left-0 w-full transition-all duration-300 ease-out ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}
            >
                <div 
                     id="mobile-menu-content"
                     className={`bg-white/95 dark:bg-gray-950/95 backdrop-blur-xl border-t border-gray-200 dark:border-gray-800`}
                >
                    <nav className="flex flex-col items-center p-4 space-y-4" aria-label="Mobile menu">
                        {navLinks.map((link) => {
                            const isExternal = !!link.href;
                            return (
                                <a
                                    key={link.label}
                                    href={isExternal ? link.href : generateHref(link.intent!)}
                                    onClick={!isExternal ? (e) => {
                                        e.preventDefault();
                                        handleNavClick(link.intent!);
                                    } : undefined}
                                    {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    className="text-lg font-semibold text-gray-900 dark:text-white hover:text-[var(--color-accent)] transition-colors duration-300 w-full text-center py-2"
                                >
                                    {link.label}
                                </a>
                            );
                        })}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;