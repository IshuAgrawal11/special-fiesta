import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const { scrollY } = useScroll();

    // Parallax effect on scroll
    const yImage = useTransform(scrollY, [0, 1000], [0, 300]);
    const yText = useTransform(scrollY, [0, 1000], [0, 150]);

    return (
        <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[var(--color-void)]">
            <motion.div
                style={{ y: yImage }}
                className="absolute inset-0 w-full h-full"
            >
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-void)] via-transparent to-transparent z-10" />
                <img
                    src="/sunny.png"
                    alt="Thousand Sunny Cyberpunk"
                    className="object-cover w-full h-full opacity-60"
                />
                <div className="absolute inset-0 scanlines" />
            </motion.div>

            <motion.div
                style={{ y: yText }}
                className="relative z-20 text-center px-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <h1 className="text-6xl md:text-8xl font-orbitron font-extrabold tracking-tighter mb-4 glitch-effect" data-text="GRAND LINE: CYBER PROTOCOL">
                    <span className="text-white">GRAND LINE:</span><br />
                    <span className="text-[var(--color-accent)] neon-text">CYBER PROTOCOL</span>
                </h1>
                <p className="text-xl md:text-2xl font-inter text-gray-300 mt-6 max-w-2xl mx-auto neo-border p-4 glass-panel rounded-lg neon-border-blue">
                    INITIATING SYSTEM OVERRIDE... NO RULES IN THIS SEA.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05, textShadow: "0 0 8px var(--color-accent)" }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-10 px-8 py-4 font-orbitron font-bold text-lg bg-transparent border-2 border-[var(--color-accent)] text-[var(--color-accent)] rounded-sm neon-border hover:bg-[var(--color-accent)] hover:text-black transition-all duration-300 uppercase tracking-widest"
                >
                    Set Sail
                </motion.button>
            </motion.div>

            {/* Grid overlay */}
            <div
                className="absolute inset-0 z-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: `
            linear-gradient(to right, var(--color-accent) 1px, transparent 1px),
            linear-gradient(to bottom, var(--color-accent) 1px, transparent 1px)
          `,
                    backgroundSize: 'clamp(20px, 4vw, 50px) clamp(20px, 4vw, 50px)',
                    maskImage: 'radial-gradient(ellipse at center, transparent 30%, black 80%)'
                }}
            />
        </div>
    );
};

export default Hero;
