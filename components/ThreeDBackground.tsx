import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface ThreeDBackgroundProps {
    particleCount?: number;
    className?: string;
}

const ThreeDBackground: React.FC<ThreeDBackgroundProps> = ({ particleCount = 5000, className = '' }) => {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mountRef.current) return;

        const currentMount = mountRef.current;

        // Scene, Camera, Renderer
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
        camera.position.z = 300;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        currentMount.appendChild(renderer.domElement);

        // Particles
        const particlesGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 1000;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const particlesMaterial = new THREE.PointsMaterial({
            color: 0xD4AF37, // Muted Gold from CSS
            size: 0.8,
            sizeAttenuation: true,
            transparent: true,
            opacity: 0.7,
            blending: THREE.AdditiveBlending,
        });

        const particles = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particles);

        // Mouse move effect
        let mouseX = 0;
        let mouseY = 0;
        const handleMouseMove = (event: MouseEvent) => {
            if (currentMount.getBoundingClientRect().width === 0) return;
            mouseX = event.clientX - (currentMount.getBoundingClientRect().left + currentMount.clientWidth / 2);
            mouseY = event.clientY - (currentMount.getBoundingClientRect().top + currentMount.clientHeight / 2);
        };
        currentMount.addEventListener('mousemove', handleMouseMove);

        // Animation loop
        const clock = new THREE.Clock();
        const animate = () => {
            const elapsedTime = clock.getElapsedTime();

            // Animate particles
            particles.rotation.y = elapsedTime * 0.05;
            particles.rotation.x = elapsedTime * 0.02;

            // Animate camera based on mouse
            camera.position.x += (mouseX * 0.001 - camera.position.x) * 0.05;
            camera.position.y += (-mouseY * 0.001 - camera.position.y) * 0.05;
            camera.lookAt(scene.position);

            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };
        animate();

        // Handle resize
        const handleResize = () => {
            if (currentMount && currentMount.clientWidth > 0 && currentMount.clientHeight > 0) {
                camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            }
        };
        const resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(currentMount);


        // Cleanup
        return () => {
            currentMount.removeEventListener('mousemove', handleMouseMove);
            resizeObserver.unobserve(currentMount);
            if (currentMount.contains(renderer.domElement)) {
                currentMount.removeChild(renderer.domElement);
            }
            renderer.dispose();
            particlesGeometry.dispose();
            particlesMaterial.dispose();
        };
    }, [particleCount]);

    return <div ref={mountRef} className={`absolute inset-0 w-full h-full ${className}`} />;
};

export default ThreeDBackground;
