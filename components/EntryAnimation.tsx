import React, { useEffect, useRef, useState } from 'react';
import { initBlackhole } from '../lib/blackhole';

interface EntryAnimationProps {
    onEnter: () => void;
}

const EntryAnimation: React.FC<EntryAnimationProps> = ({ onEnter }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isExiting, setIsExiting] = useState(false);

    const handleInternalEnter = () => {
        if (isExiting) return;
        setIsExiting(true);
        setTimeout(() => {
            onEnter();
        }, 500); // Match CSS transition duration
    };

    useEffect(() => {
        let cleanup: (() => void) | undefined;
        if (containerRef.current) {
            cleanup = initBlackhole(containerRef.current, handleInternalEnter);
        }
        return () => {
            if (cleanup) {
                cleanup();
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className={`entry-animation-container ${isExiting ? 'exiting' : ''}`}>
            <div id="blackhole-container" ref={containerRef}>
                <div className="centerHover"><span>ENTER</span></div>
            </div>
        </div>
    );
};

export default EntryAnimation;
