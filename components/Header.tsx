import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { NavigationIntent } from '../App';

interface HeaderProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const GlobeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9M3 12a9 9 0 019-9m-9 9h18" />
    </svg>
);

const SunIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

const MoonIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);


const Logo: React.FC = () => (
    <svg width="216" height="40" viewBox="0 0 216 40" className="w-auto h-8 text-black dark:text-white" xmlns="http://www.w3.org/2000/svg" aria-label="Papi Hair Design">
        <path d="M0 38 L215 38" stroke="currentColor" strokeWidth="1"/>
        <g fill="currentColor">
             {/* PAPI */}
            <path d="M5.1,28.8V6.3h8.2c2.1,0,3.9,0.5,5.3,1.6c1.4,1.1,2.1,2.6,2.1,4.6c0,1.3-0.4,2.5-1.1,3.6c-0.7,1.1-1.8,1.9-3.2,2.3l6.5,10.4h-5.2l-5.7-9.5H10v9.5H5.1z M10,19.2h2.9c1.2,0,2.2-0.4,2.8-1.1c0.7-0.7,1-1.7,1-3c0-1.2-0.3-2.2-1-2.9c-0.6-0.7-1.6-1.1-2.8-1.1H10V19.2z"/>
            <path d="M30.6,28.8V6.3h16.2v4.8H35.5v3.6h10.6v4.8H35.5v4.5h11.6v4.8H30.6z"/>
            <path d="M54.2,28.8V6.3h8.2c2.1,0,3.9,0.5,5.3,1.6c1.4,1.1,2.1,2.6,2.1,4.6c0,1.3-0.4,2.5-1.1,3.6c-0.7,1.1-1.8,1.9-3.2,2.3l6.5,10.4h-5.2l-5.7-9.5H59.1v9.5H54.2z M59.1,19.2h2.9c1.2,0,2.2-0.4,2.8-1.1c0.7-0.7,1-1.7,1-3c0-1.2-0.3-2.2-1-2.9c-0.6-0.7-1.6-1.1-2.8-1.1h-2.9V19.2z"/>
            <path d="M80.2,28.8V6.3h4.9v22.5H80.2z"/>
             {/* HAIR DESIGN */}
            <path d="M96.7,28.8V6.3h4.9v10.6h11.4V6.3h4.9v22.5h-4.9V18.1H101.6v10.7H96.7z"/>
            <path d="M125.7,28.8V6.3h11.5c1.9,0,3.5,0.4,4.7,1.2s1.8,2,1.8,3.5c0,1.4-0.5,2.6-1.4,3.5c-0.9,0.9-2.2,1.4-3.7,1.6l5.7,12.7h-5.5l-5-11.5h-3.2v11.5H125.7z M130.6,16h2.4c1,0,1.9-0.2,2.5-0.7c0.6-0.5,0.9-1.1,0.9-1.9c0-0.8-0.3-1.4-0.8-1.9c-0.6-0.5-1.3-0.7-2.3-0.7h-2.7V16z"/>
            <path d="M149.7,28.8V6.3h4.9v22.5H149.7z"/>
            <path d="M162.2,28.8V11.1h-3.9V6.3h12.8v4.8h-3.9v17.7H162.2z"/>
            <path d="M178.6,29c2.3,0,4.2-0.6,5.7-1.9l-2.2-3.7c-1,0.8-2.2,1.2-3.5,1.2c-1.5,0-2.8-0.5-3.7-1.6c-0.9-1.1-1.4-2.5-1.4-4.2c0-1.7,0.5-3.1,1.4-4.2c0.9-1.1,2.2-1.6,3.7-1.6c1.3,0,2.5,0.4,3.5,1.2l2.2-3.7c-1.5-1.2-3.4-1.8-5.7-1.8c-2.6,0-4.8,0.8-6.5,2.3c-1.7,1.5-2.6,3.6-2.6,6.1c0,2.5,0.9,4.6,2.6,6.1C173.8,28.2,176,29,178.6,29z"/>
            <path d="M189.7,28.8V6.3H199c2.4,0,4.3,0.7,5.7,2.1c1.4,1.4,2.1,3.3,2.1,5.6s-0.7,4.2-2.1,5.6c-1.4,1.4-3.3,2.1-5.7,2.1h-4.4v7.1H189.7z M194.6,16.8h4.2c1.3,0,2.4-0.4,3.2-1.3c0.8-0.9,1.2-2.1,1.2-3.6c0-1.5-0.4-2.7-1.2-3.6c-0.8-0.9-1.9-1.3-3.2-1.3h-4.2V16.8z"/>
            <path d="M210.5,28.8V6.3h4.9v22.5H210.5z"/>
        </g>
    </svg>
);

const LanguageSwitcher: React.FC = () => {
    const { language, setLanguage } = useLanguage();

    const toggleLanguage = () => {
        const newLang = language === 'sk' ? 'en' : 'sk';
        setLanguage(newLang);
    };

    return (
        <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            aria-label="Change language"
        >
            <GlobeIcon className="w-5 h-5" />
            <span className="font-bold text-sm uppercase tracking-wider">{language === 'sk' ? 'EN' : 'SK'}</span>
        </button>
    );
};

const ThemeSwitcher: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            aria-label="Toggle light/dark theme"
        >
            {theme === 'light' ? <MoonIcon className="w-5 h-5"/> : <SunIcon className="w-5 h-5"/>}
        </button>
    );
}


const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
    const { t } = useTranslation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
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
    
    // Trap focus within mobile menu when open for accessibility
    useEffect(() => {
        if (!isMenuOpen) return;
        
        const menu = document.querySelector('#mobile-menu-content');
        if (!menu) return;

        const focusableElements = 'a[href], button:not([disabled])';
        const focusableContent = Array.from(menu.querySelectorAll<HTMLElement>(focusableElements));
        const firstFocusableElement = focusableContent[0];
        const lastFocusableElement = focusableContent[focusableContent.length - 1];
        
        if (!firstFocusableElement) return; // Exit if no focusable elements

        const handleKeyDown = (e: KeyboardEvent) => {
            let isTabPressed = e.key === 'Tab' || e.keyCode === 9;
            if (!isTabPressed) return;

            if (e.shiftKey) { // Shift + Tab
                if (document.activeElement === firstFocusableElement) {
                    lastFocusableElement.focus();
                    e.preventDefault();
                }
            } else { // Tab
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

    // Return focus to menu button when menu closes
    useEffect(() => {
        if (prevIsMenuOpenRef.current && !isMenuOpen) {
            menuButtonRef.current?.focus();
        }
        prevIsMenuOpenRef.current = isMenuOpen;
    }, [isMenuOpen]);

    const navLinks = [
        { label: t('navServices'), intent: { view: 'main', sectionId: 'services' } as const },
        { label: t('navEshop'), href: 'http://www.goldhaircare.sk/affiliate/2208' },
        { label: t('navVirtualTryOn'), intent: { view: 'main', sectionId: 'virtual-try-on' } as const },
        { label: t('navBlog'), intent: { view: 'main', sectionId: 'blog' } as const },
        { label: t('navBooking'), href: 'https://services.bookio.com/papi-hair-design/widget?lang=sk' },
    ];
    
    const handleNavClick = (intent: NavigationIntent) => {
        onNavigate(intent);
        setIsMenuOpen(false);
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md border-b ${scrolled ? 'bg-white/90 dark:bg-black/90 border-gray-200 dark:border-white/20 shadow-lg' : 'bg-white/50 dark:bg-black/50 border-gray-200/50 dark:border-white/10'}`} aria-label="Main navigation">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <button 
                            onClick={() => onNavigate({ view: 'main' })}
                            className="flex items-center group cursor-pointer" 
                            aria-label="Papi Hair Design Home"
                        >
                            <Logo />
                        </button>
                    </div>

                    <nav className="hidden md:flex md:items-center md:space-x-8" aria-label="Desktop menu">
                        {navLinks.map((link) => (
                            link.href ? (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-800 dark:text-gray-200 hover:text-black dark:hover:text-white transition-colors duration-300 relative group text-sm uppercase tracking-widest"
                                >
                                    {link.label}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black dark:bg-white transition-all duration-300 group-hover:w-full"></span>
                                </a>
                            ) : (
                                <button
                                    key={link.label}
                                    onClick={() => handleNavClick(link.intent!)}
                                    className="text-gray-800 dark:text-gray-200 hover:text-black dark:hover:text-white transition-colors duration-300 relative group text-sm uppercase tracking-widest"
                                >
                                    {link.label}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black dark:bg-white transition-all duration-300 group-hover:w-full"></span>
                                </button>
                            )
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                         <LanguageSwitcher />
                         <ThemeSwitcher />

                        <div className="md:hidden">
                            <button 
                                ref={menuButtonRef}
                                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                                className="text-black dark:text-white hover:opacity-75" 
                                aria-expanded={isMenuOpen} 
                                aria-controls="mobile-menu" 
                                aria-label="Toggle mobile menu"
                            >
                                {isMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div 
                id="mobile-menu"
                className={`md:hidden absolute top-20 left-0 w-full overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96' : 'max-h-0'}`}
            >
                <div 
                     id="mobile-menu-content"
                     className={`bg-white/95 dark:bg-black/95 backdrop-blur-lg`}
                >
                    <nav className="flex flex-col items-center p-4 space-y-4" aria-label="Mobile menu">
                        {navLinks.map((link) => (
                             link.href ? (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-lg text-black dark:text-white hover:opacity-75 transition-colors duration-300 w-full text-center py-2"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.label}
                                </a>
                             ) : (
                                <button
                                    key={link.label}
                                    onClick={() => handleNavClick(link.intent!)}
                                    className="text-lg text-black dark:text-white hover:opacity-75 transition-colors duration-300 w-full text-center py-2"
                                >
                                    {link.label}
                                </button>
                            )
                        ))}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;