import { useEffect, useRef } from 'react';

export const useParallax = <T extends HTMLElement>(speed: number = 0.3) => {
    const ref = useRef<T>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (ref.current) {
                const yOffset = window.pageYOffset;
                ref.current.style.transform = `translate3d(0, ${yOffset * speed}px, 0)`;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [speed]);

    return { ref };
};
