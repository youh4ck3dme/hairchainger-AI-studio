import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../context/LanguageContext';
import { NavigationIntent } from '../App';
import { siteConfig } from '../config/siteConfig';
import { useCart } from '../context/CartContext';
import { Icon } from './Icons';

interface HeaderProps {
    onNavigate: (intent: NavigationIntent) => void;
    isMenuOpen: boolean;
    setIsMenuOpen: (isOpen: boolean) => void;
}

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
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            aria-label="Change language"
        >
            <Icon id="globe" className="w-5 h-5" />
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
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-lg border-b ${scrolled ? 'bg-gray-950/80 border-gray-800 shadow-2xl' : 'bg-transparent border-transparent'}`} aria-label="Main navigation">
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
                                className="text-gray-300 hover:text-white transition-colors duration-300 relative group text-sm font-medium uppercase tracking-wider"
                            >
                                {link.label}
                                <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-[var(--color-accent)] transition-all duration-300 group-hover:w-full"></span>
                            </button>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                         <LanguageSwitcher />

                         <button onClick={() => setIsCartOpen(true)} className="relative text-gray-400 hover:text-white transition-colors" aria-label="Open shopping cart">
                             <Icon id="shopping-cart" className="w-6 h-6" />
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
                                className="text-white hover:opacity-75" 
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
                     className={`bg-gray-950/95 backdrop-blur-xl border-t border-gray-800`}
                >
                    <nav className="flex flex-col items-center p-4 space-y-4" aria-label="Mobile menu">
                        {navLinks.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => handleNavClick(link.intent!)}
                                className="text-lg font-semibold text-white hover:text-[var(--color-accent)] transition-colors duration-300 w-full text-center py-2"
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