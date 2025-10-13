import React, { useRef, useEffect, useState } from 'react';

interface ElegantLinesEntryProps {
    onEnter: () => void;
}

const ElegantLinesEntry: React.FC<ElegantLinesEntryProps> = ({ onEnter }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const buttonCanvasRef = useRef<HTMLCanvasElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const layer1Ref = useRef<HTMLSpanElement>(null);
    const layer2Ref = useRef<HTMLSpanElement>(null);
    const layer3Ref = useRef<HTMLSpanElement>(null);

    const [isExiting, setIsExiting] = useState(false);
    const [isContentVisible, setIsContentVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsContentVisible(true), 500);
        return () => clearTimeout(timer);
    }, []);
    
    // Effect for the main background canvas animation
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];
        
        const setup = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.scale(dpr, dpr);
            particles = [];
            const numParticles = window.innerWidth > 768 ? 400 : 200;
            for (let i = 0; i < numParticles; i++) {
                particles.push(new Particle(canvas.clientWidth, canvas.clientHeight));
            }
        };

        class Particle {
            x: number; y: number; oldX: number; oldY: number; life: number; maxLife: number;
            color: string; width: number;

            constructor(width: number, height: number) {
                this.reset(width, height);
            }

            update(width: number, height: number, isExiting: boolean) {
                const angle = (Math.cos(this.x / (width * 0.4)) + Math.sin(this.y / (height * 0.4))) * Math.PI;
                const speed = isExiting ? 15 : 1.2;
                
                this.oldX = this.x;
                this.oldY = this.y;
                this.x += Math.cos(angle) * speed;
                this.y += Math.sin(angle) * speed;
                this.life--;

                if (this.life <= 0 || this.x < -10 || this.x > width + 10 || this.y < -10 || this.y > height + 10) {
                    if (!isExiting) {
                        this.reset(width, height);
                    }
                }
            }

            reset(width: number, height: number) {
                 this.x = Math.random() * width;
                 this.y = Math.random() * height;
                 this.oldX = this.x;
                 this.oldY = this.y;
                 this.maxLife = Math.random() * 150 + 80;
                 this.life = this.maxLife;
                 const colors = ['rgba(212, 175, 55, 0.7)', 'rgba(255, 255, 255, 0.6)', 'rgba(212, 175, 55, 0.4)'];
                 this.color = colors[Math.floor(Math.random() * colors.length)];
                 this.width = Math.random() * 1.2 + 0.3;
            }

            draw(context: CanvasRenderingContext2D) {
                context.beginPath();
                context.strokeStyle = this.color;
                context.lineWidth = this.width;
                context.moveTo(this.oldX, this.oldY);
                context.lineTo(this.x, this.y);
                context.stroke();
            }
        }
        
        let localIsExiting = false;
        
        const animate = () => {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, width, height);

            particles.forEach(p => {
                p.update(width, height, localIsExiting);
                p.draw(ctx);
            });

            animationFrameId = requestAnimationFrame(animate);
        };
        
        setup();
        animate();
        
        const handleResize = () => setup();
        window.addEventListener('resize', handleResize);

        (canvas as any).triggerExit = () => {
            localIsExiting = true;
        };

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    // Effect for the "Liquid Gold" button background animation
    useEffect(() => {
        const canvas = buttonCanvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let lines: any[] = [];
        let frame = 0;

        const setup = () => {
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);
            
            lines = Array.from({ length: 5 }, () => ({
                y: Math.random() * rect.height,
                speed: Math.random() * 0.2 + 0.1,
                amplitude: Math.random() * (rect.height / 20) + (rect.height / 30),
                frequency: Math.random() * 0.02 + 0.01,
                opacity: Math.random() * 0.4 + 0.2
            }));
        };

        const animateButton = () => {
            const { width, height } = canvas;
            ctx.clearRect(0, 0, width, height);

            lines.forEach(line => {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(212, 175, 55, ${line.opacity})`;
                ctx.lineWidth = 1.5;
                
                for (let x = 0; x < width; x++) {
                    const yPos = line.y + Math.sin(x * line.frequency + frame * 0.05) * line.amplitude;
                    x === 0 ? ctx.moveTo(x, yPos) : ctx.lineTo(x, yPos);
                }
                ctx.stroke();
                
                line.y += line.speed;
                if (line.y > height + 10) line.y = -10;
            });
            
            frame++;
            animationFrameId = requestAnimationFrame(animateButton);
        };

        setup();
        animateButton();

        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        const button = buttonRef.current;
        if (!button) return;
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const deltaX = (x - centerX) / centerX;
        const deltaY = (y - centerY) / centerY;

        if (layer1Ref.current) layer1Ref.current.style.transform = `translate(${deltaX * 8}px, ${deltaY * 8}px)`;
        if (layer2Ref.current) layer2Ref.current.style.transform = `translate(${deltaX * 4}px, ${deltaY * 4}px)`;
        if (layer3Ref.current) layer3Ref.current.style.transform = `translate(${deltaX * 2}px, ${deltaY * 2}px)`;
    };

     const handleMouseLeave = () => {
        if (layer1Ref.current) layer1Ref.current.style.transform = `translate(0, 0)`;
        if (layer2Ref.current) layer2Ref.current.style.transform = `translate(0, 0)`;
        if (layer3Ref.current) layer3Ref.current.style.transform = `translate(0, 0)`;
    };

    useEffect(() => {
        if (isExiting && canvasRef.current) {
            (canvasRef.current as any).triggerExit?.();
        }
    }, [isExiting]);

    const handleEnterClick = () => {
        if (isExiting) return;
        setIsExiting(true);
        setTimeout(onEnter, 500); // Match CSS transition duration
    };
    
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Enter') handleEnterClick();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isExiting, onEnter]);

    return (
        <div className={`entry-animation-container ${isExiting ? 'exiting' : ''}`}>
            <canvas ref={canvasRef} className="entry-canvas" />
            <div className="entry-center">
                <button 
                    ref={buttonRef}
                    onClick={handleEnterClick}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    className={`entry-button ${isContentVisible ? 'visible' : ''} ${isExiting ? 'exiting' : ''}`}
                    aria-label="Enter Papi Hair Design"
                >
                    <canvas ref={buttonCanvasRef} className="entry-button-canvas" />
                    <span ref={layer3Ref} className="entry-text-layer layer-3 text-3d">PAPI</span>
                    <span ref={layer2Ref} className="entry-text-layer layer-2 text-3d">PAPI</span>
                    <span ref={layer1Ref} className="entry-text-layer layer-1 text-3d">PAPI</span>
                </button>
                <h2 className={`entry-subtitle ${isContentVisible ? 'visible' : ''} ${isExiting ? 'exiting' : ''}`}>
                    Hair Design
                </h2>
            </div>
        </div>
    );
};

export default ElegantLinesEntry;