import React from 'react';

// Using a static path, consistent with the project's asset handling.
const logoSrc = '/assets/logo.webp';

interface LogoProps {
    className?: string;
    alt?: string;
    ariaLabel?: string;
}

const Logo: React.FC<LogoProps> = ({ className, alt = "Papi Hair Design Logo", ariaLabel = "Papi Hair Design" }) => {
    return (
        <img src={logoSrc} alt={alt} className={className} aria-label={ariaLabel} />
    );
};

export default Logo;
