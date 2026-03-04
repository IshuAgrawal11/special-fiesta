import { motion, type Variants } from 'framer-motion';

const CREW_DATA = [
    { id: 1, name: 'Monkey D. Luffy', role: 'Captain', bounty: '3,000,000,000', icon: 'M' },
    { id: 2, name: 'Roronoa Zoro', role: 'Swordsman', bounty: '1,111,000,000', icon: 'Z' },
    { id: 3, name: 'Nami', role: 'Navigator', bounty: '366,000,000', icon: 'N' },
    { id: 4, name: 'Usopp', role: 'Sniper', bounty: '500,000,000', icon: 'U' },
    { id: 5, name: 'Sanji', role: 'Cook', bounty: '1,032,000,000', icon: 'S' },
    { id: 6, name: 'Tony Tony Chopper', role: 'Doctor', bounty: '1,000', icon: 'C' },
    { id: 7, name: 'Nico Robin', role: 'Archaeologist', bounty: '930,000,000', icon: 'R' },
    { id: 8, name: 'Franky', role: 'Shipwright', bounty: '394,000,000', icon: 'F' },
    { id: 9, name: 'Brook', role: 'Musician', bounty: '383,000,000', icon: 'B' },
    { id: 10, name: 'Jinbe', role: 'Helmsman', bounty: '1,100,000,000', icon: 'J' },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: 'spring', bounce: 0.4 }
    },
};

const BountyCard = ({ member }: { member: typeof CREW_DATA[0] }) => {
    return (
        <motion.div
            variants={cardVariants}
            whileHover={{ scale: 1.05, y: -10 }}
            className="group relative bg-[#111] p-6 rounded-lg glass-panel neon-border transition-colors duration-300 hover:border-[var(--color-accent)] overflow-hidden cursor-crosshair min-h-[300px] flex flex-col justify-between"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-accent)] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

            <div className="flex justify-between items-start mb-4 relative z-10">
                <h3 className="font-orbitron font-bold text-2xl tracking-widest text-[#ccc] group-hover:text-white group-hover:neon-text transition-colors">
                    {member.name.toUpperCase()}
                </h3>
                <span className="text-[var(--color-neon-blue)] font-mono text-sm opacity-50 group-hover:opacity-100 transition-opacity">
                    ID: {member.id.toString().padStart(3, '0')}
                </span>
            </div>

            <div className="relative z-10 flex-grow flex items-center justify-center py-6">
                <div className="w-24 h-24 rounded-full border-2 border-[#333] flex items-center justify-center bg-black group-hover:border-[var(--color-accent)] group-hover:shadow-[0_0_15px_var(--color-accent)] transition-all duration-300">
                    <span className="font-orbitron text-4xl text-[#333] group-hover:text-[var(--color-accent)] transition-colors">
                        {member.icon}
                    </span>
                </div>
            </div>

            <div className="relative z-10 mt-auto border-t border-[#333] pt-4 group-hover:border-[var(--color-accent)] transition-colors">
                <p className="text-[var(--color-neon-blue)] font-orbitron text-xs uppercase tracking-[0.2em] mb-1">
                    {member.role}
                </p>
                <div className="flex items-center space-x-2">
                    <span className="font-orbitron text-xl text-green-500 font-bold">฿</span>
                    <span className="font-mono text-xl font-bold text-[#888] group-hover:text-green-400 group-hover:glitch-effect transition-colors duration-200">
                        {member.bounty}
                    </span>
                </div>
            </div>

            {/* Decorative cyber elements */}
            <div className="absolute inset-x-0 bottom-0 h-[100px] bg-gradient-to-t from-[var(--color-accent)] opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity duration-300"></div>
        </motion.div>
    );
};

const BountyGrid = () => {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
            {CREW_DATA.map((member) => (
                <BountyCard key={member.id} member={member} />
            ))}
        </motion.div>
    );
};

export default BountyGrid;
