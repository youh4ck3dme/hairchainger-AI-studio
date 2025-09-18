
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { NavigationIntent } from '../App';

interface FooterProps {
    onNavigate: (intent: NavigationIntent) => void;
}

const SocialIcon: React.FC<{ href: string, path: string, ariaLabel: string }> = ({ href, path, ariaLabel }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 dark:text-gray-500 hover:text-black dark:hover:text-white transition-colors" aria-label={ariaLabel}>
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d={path}></path>
        </svg>
    </a>
);

const socialIconsData = [
    { href: "https://www.instagram.com/papi_hair_design/", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664 4.771 4.919-4.919 1.266.058 1.644.07 4.85.07m0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.359 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.359-.2 6.78-2.618 6.98-6.98.058-1.281.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.2-4.359-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z", ariaLabel: "Instagram" },
];


const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    const { t } = useTranslation();

    const footerLinks = {
        services: [
            { name: t('footer_services_mens'), intent: { view: 'main', sectionId: 'services' } as const },
            { name: t('footer_services_womens'), intent: { view: 'main', sectionId: 'services' } as const },
            { name: t('footer_services_coloring'), intent: { view: 'main', sectionId: 'services' } as const },
            { name: t('footer_services_treatments'), intent: { view: 'main', sectionId: 'services' } as const },
        ],
        company: [
            { name: t('footer_company_about'), intent: { view: 'about' } as const },
            { name: t('footer_company_team'), intent: { view: 'team' } as const },
            { name: t('footer_company_contact'), intent: { view: 'main', sectionId: 'footer' } as const },
            { name: t('footer_company_blog'), intent: { view: 'main', sectionId: 'blog' } as const },
        ],
        support: [
            { name: t('footer_support_faq') },
            { name: t('footer_support_booking'), href: 'https://services.bookio.com/papi-hair-design/widget?lang=sk' },
            { name: t('footer_support_pricing'), intent: { view: 'main', sectionId: 'services' } as const },
            { name: t('footer_support_reviews') },
        ],
    };
    
    type Link = { name: string; href?: string; intent?: NavigationIntent; };

    const renderLinks = (links: Link[]) => (
         <ul className="space-y-4">
            {links.map((link) => {
                const isComingSoon = !link.intent && !link.href;
                return (
                    <li key={link.name}>
                        {link.intent ? (
                            <button
                                onClick={() => onNavigate(link.intent!)}
                                className="text-left text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
                            >
                                {link.name}
                            </button>
                        ) : isComingSoon ? (
                             <button
                                disabled
                                className="text-sm text-left text-gray-500 dark:text-gray-600 cursor-not-allowed"
                                title={t('blogComingSoon')}
                            >
                                {link.name}
                            </button>
                        ) : (
                            <a 
                                href={link.href || '#'} 
                                className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
                                {...(link.href && link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            >
                                {link.name}
                            </a>
                        )}
                    </li>
                );
            })}
        </ul>
    );

    return (
        <footer id="footer" className="bg-gray-100 dark:bg-black/95 border-t border-gray-200 dark:border-white/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
                {/* Links and Info Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Basic Info */}
                    <div className="lg:col-span-5">
                        <h4 className="text-2xl font-serif font-bold text-black dark:text-white mb-4">{t('footer_companyName')}</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
                            {t('footer_companyDescription')}
                        </p>
                         <div>
                            <h5 className="font-bold text-gray-800 dark:text-gray-200 mb-4 uppercase tracking-wider text-sm">{t('footer_contactUs_title')}</h5>
                            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                                <li className="flex items-start">
                                    <svg className="w-5 h-5 text-gray-400 dark:text-gray-500 mt-0.5 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <a href="https://www.google.com/maps/search/?api=1&query=Trieda+SNP+61,+Kosice,+Slovakia" target="_blank" rel="noopener noreferrer" className="ml-3 hover:text-black dark:hover:text-white transition-colors">
                                        Trieda SNP 61, Kosice, Slovakia
                                    </a>
                                </li>
                                <li className="flex items-center">
                                    <svg className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <a href="tel:+421949459624" className="ml-3 hover:text-black dark:hover:text-white transition-colors">
                                        0949 459 624
                                    </a>
                                </li>
                                <li className="flex items-center">
                                    <svg className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <a href="mailto:papihairdesign@gmail.com" className="ml-3 hover:text-black dark:hover:text-white transition-colors">
                                        papihairdesign@gmail.com
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
                        {/* Service Links */}
                        <div>
                            <h4 className="text-base font-bold text-black dark:text-white uppercase tracking-wider mb-6">{t('footer_services_title')}</h4>
                            {renderLinks(footerLinks.services)}
                        </div>
                        
                        {/* Company Links */}
                        <div>
                            <h4 className="text-base font-bold text-black dark:text-white uppercase tracking-wider mb-6">{t('footer_company_title')}</h4>
                            {renderLinks(footerLinks.company)}
                        </div>

                        {/* Support Links */}
                        <div>
                            <h4 className="text-base font-bold text-black dark:text-white uppercase tracking-wider mb-6">{t('footer_support_title')}</h4>
                            {renderLinks(footerLinks.support)}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-gray-200 dark:bg-black py-6 border-t border-gray-200 dark:border-white/10">
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center sm:text-left">
                            &copy; {new Date().getFullYear()} {t('footer_copyright')}
                        </p>
                        <div className="flex justify-center gap-6">
                            {socialIconsData.map(icon => (
                                <SocialIcon key={icon.ariaLabel} href={icon.href} path={icon.path} ariaLabel={icon.ariaLabel} />
                            ))}
                        </div>
                    </div>
                 </div>
            </div>
        </footer>
    );
};

export default Footer;