import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { NavigationIntent } from '../App';
import { Icon } from './Icons';
import AnimatedPapiLogo from './AnimatedPapiLogo';

interface HeaderProps {
    onNavigate: (intent: NavigationIntent) => void;
    isMenuOpen: boolean;
    setIsMenuOpen: (isOpen: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, isMenuOpen, setIsMenuOpen }) => {
    const { t } = useTranslation();
    const { language, setLanguage } = useLanguage();
    const { cartCount, setIsCartOpen } = useCart();
    const { isAuthenticated, login } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);

    const navLinks = [
        { name: t('nav_home'), intent: { view: 'main' } as const },
        { name: t('nav_about'), intent: { view: 'about' } as const },
        { name: t('navServices'), intent: { view: 'main', sectionId: 'services' } as const },
        { name: t('navEshop'), intent: { view: 'shop' } as const },
        { name: t('nav_contact'), intent: { view: 'contact' } as const },
        { name: t('navBooking'), intent: { view: 'booking' } as const }
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (intent: NavigationIntent) => {
        onNavigate(intent);
        setIsMenuOpen(false);
    };

    const toggleLanguage = () => {
        setLanguage(language === 'sk' ? 'en' : 'sk');
    };

    const handleProfileClick = () => {
        if (isAuthenticated) {
            onNavigate({ view: 'profile' });
        } else {
            // In a real app, this would open a login modal.
            // For this project, we'll just simulate a login.
            login();
        }
        setIsMenuOpen(false);
    }
    
    const menuId = "mobile-menu";

    return (
        <>
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-black/80 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <button onClick={() => handleNavClick({ view: 'main' })} className="flex-shrink-0">
                            <AnimatedPapiLogo variant="header" />
                        </button>

                        {/* Desktop Nav */}
                        <nav className="hidden lg:flex lg:items-center lg:space-x-8">
                            {navLinks.map(link => (
                                <button key={link.name} onClick={() => handleNavClick(link.intent)} className="nav-link">
                                    {link.name}
                                </button>
                            ))}
                        </nav>

                        {/* Icons */}
                        <div className="flex items-center space-x-4">
                            <button onClick={toggleLanguage} className="nav-icon" aria-label="Toggle language">
                                <Icon id="globe" className="w-6 h-6" />
                            </button>
                            <button onClick={() => setIsCartOpen(true)} className="nav-icon relative" aria-label="Open cart">
                                <Icon id="shopping-cart" className="w-6 h-6" />
                                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                            </button>
                             <button onClick={handleProfileClick} className="nav-icon" aria-label={isAuthenticated ? t('profile_button_aria_view') : t('profile_button_aria_login')}>
                                <Icon id="user" className="w-6 h-6" />
                            </button>
                            <div className="lg:hidden">
                                <button 
                                    onClick={() => setIsMenuOpen(!isMenuOpen)} 
                                    className="nav-icon" 
                                    aria-label="Toggle menu"
                                    aria-controls={menuId}
                                    aria-expanded={isMenuOpen}
                                >
                                    <Icon id={isMenuOpen ? 'close' : 'menu'} className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Nav Overlay */}
             <div 
                className={`fixed inset-0 z-30 bg-black/60 transition-opacity duration-300 lg:hidden ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} 
                onClick={() => setIsMenuOpen(false)}
                aria-hidden="true"
            />
            
            {/* Mobile Nav Panel */}
            <div
                id={menuId}
                className={`fixed top-0 right-0 bottom-0 z-40 w-full max-w-xs bg-black/95 backdrop-blur-lg transition-transform duration-300 ease-in-out lg:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="mobile-menu-title"
                hidden={!isMenuOpen}
            >
                <div className={`h-full flex flex-col`}>
                     <div className="p-4 flex justify-between items-center border-b border-gray-800 flex-shrink-0">
                        <h2 id="mobile-menu-title" className="text-xl font-serif text-white">Menu</h2>
                        <button onClick={() => setIsMenuOpen(false)} className="nav-icon" aria-label="Close menu">
                             <Icon id="close" className="w-6 h-6" />
                        </button>
                     </div>
                    <nav className={`flex flex-col items-start p-8 space-y-6 flex-grow stagger-children ${isMenuOpen ? 'is-visible' : ''}`}>
                        {navLinks.map(link => (
                            <button key={link.name} onClick={() => handleNavClick(link.intent)} className="text-2xl font-serif text-white hover:text-[var(--color-accent)] transition-colors">
                                {link.name}
                            </button>
                        ))}
                    </nav>
                    <div className="p-8 border-t border-gray-800">
                        <button onClick={() => handleNavClick({ view: 'admin' })} className="text-xl font-serif text-gray-400 hover:text-[var(--color-accent)] transition-colors">
                            {t('nav_admin')}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;