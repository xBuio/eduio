import React, { useRef, useEffect } from 'react';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
}

interface ParticleBackgroundProps {
    className?: string;
}

const ParticleBackground: React.FC<ParticleBackgroundProps> = ({ className }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const mouseRef = useRef({ x: 0, y: 0 });
    const animationFrameRef = useRef<number>(0);
    const isDarkModeRef = useRef<boolean>(document.documentElement.classList.contains('dark'));

    useEffect(() => {
        // Theme observer
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    isDarkModeRef.current = document.documentElement.classList.contains('dark');
                }
            });
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
        });

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Initialize particles
        const initParticles = () => {
            const particleCount = Math.floor((canvas.width * canvas.height) / 15000); // Dynamic based on screen size
            const particles: Particle[] = [];

            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: (Math.random() - 0.5) * 0.3,
                    size: Math.random() * 1.5 + 0.5,
                });
            }

            particlesRef.current = particles;
        };

        initParticles();

        // Mouse move handler
        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener('mousemove', handleMouseMove);

        // Animation loop
        const animate = () => {
            const isDark = isDarkModeRef.current;

            // Background Color
            ctx.fillStyle = isDark ? '#050505' : '#F3F4F6';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const particles = particlesRef.current;
            const mouse = mouseRef.current;

            // Update and draw particles
            particles.forEach((particle, i) => {
                // Mouse interaction (gentle repulsion)
                const dx = particle.x - mouse.x;
                const dy = particle.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const interactionRadius = 150;

                if (distance < interactionRadius) {
                    const force = (interactionRadius - distance) / interactionRadius;
                    particle.vx += (dx / distance) * force * 0.05;
                    particle.vy += (dy / distance) * force * 0.05;
                }

                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;

                // Apply velocity damping
                particle.vx *= 0.98;
                particle.vy *= 0.98;

                // Add small random movement
                particle.vx += (Math.random() - 0.5) * 0.02;
                particle.vy += (Math.random() - 0.5) * 0.02;

                // Clamp velocity
                const maxVelocity = 1;
                const vel = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
                if (vel > maxVelocity) {
                    particle.vx = (particle.vx / vel) * maxVelocity;
                    particle.vy = (particle.vy / vel) * maxVelocity;
                }

                // Wrap around edges
                if (particle.x < 0) particle.x = canvas.width;
                if (particle.x > canvas.width) particle.x = 0;
                if (particle.y < 0) particle.y = canvas.height;
                if (particle.y > canvas.height) particle.y = 0;

                // Draw particle
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                // Particle Color
                ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.4)' : 'rgba(75, 85, 99, 0.6)'; // #4B5563
                ctx.fill();

                // Draw connections
                for (let j = i + 1; j < particles.length; j++) {
                    const other = particles[j];
                    const dx = particle.x - other.x;
                    const dy = particle.y - other.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    const maxDistance = 120;

                    if (distance < maxDistance) {
                        const opacity = (1 - distance / maxDistance) * 0.35;

                        // Line Colors
                        let strokeStyle;
                        if (isDark) {
                            // Brand Indigo (#4F46E5) with subtle Rose accent (#E11D48)
                            const hue = (i + j) % 5 === 0 ? '225, 29, 72' : '79, 70, 229';
                            strokeStyle = `rgba(${hue}, ${opacity})`;
                        } else {
                            // Light mode: Darker Indigo for visibility
                            const hue = (i + j) % 5 === 0 ? '225, 29, 72' : '67, 56, 202'; // Indigo-700
                            strokeStyle = `rgba(${hue}, ${opacity})`;
                        }

                        ctx.beginPath();
                        ctx.moveTo(particle.x, particle.y);
                        ctx.lineTo(other.x, other.y);
                        ctx.strokeStyle = strokeStyle;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            });

            animationFrameRef.current = requestAnimationFrame(animate);
        };

        animate();

        // Cleanup
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className={`fixed inset-0 w-full h-full ${className || ''}`}
            style={{ zIndex: 0 }}
        />
    );
};

export default ParticleBackground;
