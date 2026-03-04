import { motion } from 'framer-motion';
import { Home, Users, Terminal, Zap } from 'lucide-react';

const Navigation = ({ hakiMode, toggleHakiMode }: { hakiMode: boolean, toggleHakiMode: () => void }) => {
    const navItems = [
        { name: 'Home', icon: <Home size={20} />, href: '#home' },
        { name: 'Crew', icon: <Users size={20} />, href: '#crew' },
        { name: 'Terminal', icon: <Terminal size={20} />, href: '#terminal' },
    ];

    return (
        <motion.nav
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-[100] flex items-center p-2 rounded-2xl glass-panel shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-[rgba(255,255,255,0.1)] gap-2 bg-[#050505]/60 backdrop-blur-xl"
        >
            {navItems.map((item) => (
                <motion.a
                    key={item.name}
                    href={item.href}
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                    whileTap={{ scale: 0.9 }}
                    className="relative group p-3 rounded-xl flex flex-col items-center justify-center transition-colors text-white/70 hover:text-white"
                >
                    {item.icon}

                    {/* Tooltip */}
                    <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-all duration-200 bg-[var(--color-accent)] text-black font-orbitron text-xs py-1 px-3 rounded-sm neon-border">
                        {item.name}
                    </span>

                    <div className="absolute inset-0 border border-transparent group-hover:border-[var(--color-neon-blue)] rounded-xl transition-all opacity-0 group-hover:opacity-100 shadow-[0_0_10px_var(--color-neon-blue)] pointer-events-none"></div>
                </motion.a>
            ))}

            <div className="w-px h-8 bg-white/20 mx-2"></div>

            <motion.button
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleHakiMode}
                className={`relative group p-3 rounded-xl flex flex-col items-center justify-center transition-colors ${hakiMode ? 'text-[var(--color-accent)]' : 'text-white/70 hover:text-white'}`}
            >
                <Zap size={20} className={hakiMode ? 'animate-pulse drop-shadow-[0_0_5px_var(--color-accent)]' : ''} />

                <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-all duration-200 bg-[#111] text-[var(--color-accent)] font-orbitron text-xs py-1 px-3 border border-[var(--color-accent)] rounded-sm whitespace-nowrap">
                    {hakiMode ? 'CONQUEROR HAKI ON' : 'ACTIVATE HAKI'}
                </span>

                <div className={`absolute inset-0 rounded-xl transition-all pointer-events-none ${hakiMode ? 'border border-[var(--color-accent)] shadow-[0_0_15px_var(--color-accent)] inset-0' : 'border border-transparent group-hover:border-[var(--color-accent)] opacity-0 group-hover:opacity-100'}`}></div>
            </motion.button>

        </motion.nav>
    );
};

export default Navigation;
