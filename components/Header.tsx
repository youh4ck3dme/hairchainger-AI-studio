
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../context/LanguageContext';
import { NavigationIntent } from '../App';
import { siteConfig } from '../config/siteConfig';
import { useCart } from '../context/CartContext';

interface HeaderProps {
    onNavigate: (intent: NavigationIntent) => void;
    isMenuOpen: boolean;
    setIsMenuOpen: (isOpen: boolean) => void;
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

const CartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);


const Logo: React.FC = () => (
    <img src="/assets/logo.webp" alt="Papi Hair Design Logo" className="h-12 w-auto" aria-label="Papi Hair Design" />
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
            className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors"
            aria-label="Change language"
        >
            <GlobeIcon className="w-5 h-5" />
            <span className="font-bold text-sm uppercase tracking-wider">{language === 'sk' ? 'EN' : 'SK'}</span>
        </button>
    );
};

const Header: React.FC<HeaderProps> = ({ onNavigate, isMenuOpen, setIsMenuOpen }) => {
    const { t } = useTranslation();
    const { cartCount, setIsCartOpen } = useCart();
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
        { label: t('navEshop'), intent: { view: 'shop' } as const },
        { label: t('navVirtualTryOn'), intent: { view: 'main', sectionId: 'virtual-try-on' } as const },
        { label: t('navBlog'), intent: { view: 'main', sectionId: 'blog' } as const },
        { label: t('navBooking'), intent: { view: 'booking' } as const },
    ];
    
    const handleNavClick = (intent: NavigationIntent) => {
        onNavigate(intent);
        setIsMenuOpen(false);
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-lg border-b ${scrolled ? 'bg-white/80 border-gray-200 shadow-md' : 'bg-transparent border-transparent'}`} aria-label="Main navigation">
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

                    <nav className="hidden md:flex md:items-center md:space-x-10" aria-label="Desktop menu">
                        {navLinks.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => handleNavClick(link.intent!)}
                                className="text-gray-700 hover:text-black transition-colors duration-300 relative group text-sm font-medium uppercase tracking-wider"
                            >
                                {link.label}
                                <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-[var(--color-accent)] transition-all duration-300 group-hover:w-full"></span>
                            </button>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                         <LanguageSwitcher />

                         <button onClick={() => setIsCartOpen(true)} className="relative text-gray-500 hover:text-black transition-colors" aria-label="Open shopping cart">
                             <CartIcon className="w-6 h-6" />
                             {cartCount > 0 && (
                                 <span className="absolute -top-2 -right-2 w-5 h-5 bg-[var(--color-accent)] text-black text-xs font-bold rounded-full flex items-center justify-center">
                                     {cartCount}
                                 </span>
                             )}
                         </button>

                        <div className="md:hidden">
                            <button 
                                ref={menuButtonRef}
                                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                                className="text-black hover:opacity-75" 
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
                className={`md:hidden absolute top-20 left-0 w-full overflow-hidden transition-all duration-500 ease-in-out ${isMenuOpen ? 'max-h-96' : 'max-h-0'}`}
            >
                <div 
                     id="mobile-menu-content"
                     className={`bg-white/95 backdrop-blur-xl border-t border-gray-200`}
                >
                    <nav className="flex flex-col items-center p-4 space-y-4" aria-label="Mobile menu">
                        {navLinks.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => handleNavClick(link.intent!)}
                                className="text-lg font-semibold text-black hover:text-[var(--color-accent)] transition-colors duration-300 w-full text-center py-2"
                            >
                                {link.label}
                            </button>
                        ))}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;
