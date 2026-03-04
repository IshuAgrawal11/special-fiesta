import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            // Check if we are hovering over a clickable element
            if (
                target.tagName.toLowerCase() === 'button' ||
                target.tagName.toLowerCase() === 'a' ||
                target.closest('button') ||
                target.closest('a') ||
                target.classList.contains('cursor-pointer') ||
                target.closest('.cursor-pointer') ||
                window.getComputedStyle(target).cursor === 'pointer'
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[var(--color-accent)] pointer-events-none z-[9999] flex items-center justify-center mix-blend-screen"
                animate={{
                    x: mousePosition.x - 16,
                    y: mousePosition.y - 16,
                    scale: isHovering ? 1.5 : 1,
                    backgroundColor: isHovering ? 'rgba(255, 0, 60, 0.1)' : 'transparent',
                    borderColor: isHovering ? 'var(--color-neon-blue)' : 'var(--color-accent)'
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
            >
                {/* Crosshair inner dot */}
                <motion.div
                    className="w-1 h-1 bg-[var(--color-accent)] rounded-full"
                    animate={{
                        scale: isHovering ? 0 : 1,
                        backgroundColor: isHovering ? 'var(--color-neon-blue)' : 'var(--color-accent)'
                    }}
                />

                {/* Crosshair lines (only visible on hover) */}
                <motion.div
                    className="absolute w-full h-[1px] bg-[var(--color-neon-blue)]"
                    initial={{ opacity: 0, rotate: 45 }}
                    animate={{
                        opacity: isHovering ? 0.8 : 0,
                        rotate: isHovering ? 90 : 45
                    }}
                    transition={{ duration: 0.2 }}
                />
                <motion.div
                    className="absolute w-[1px] h-full bg-[var(--color-neon-blue)]"
                    initial={{ opacity: 0, rotate: 45 }}
                    animate={{
                        opacity: isHovering ? 0.8 : 0,
                        rotate: isHovering ? 90 : 45
                    }}
                    transition={{ duration: 0.2 }}
                />
            </motion.div>
        </>
    );
};

export default CustomCursor;
