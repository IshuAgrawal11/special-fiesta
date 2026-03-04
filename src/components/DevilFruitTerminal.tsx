import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer
} from 'recharts';

const DEVIL_FRUITS = [
    {
        id: 'GomuGomu',
        name: 'Gomu Gomu no Mi / Hito Hito no Mi (Nika)',
        type: 'Mythical Zoan',
        user: 'Monkey D. Luffy',
        desc: 'Grants the user\'s body the properties of rubber and limited reality-bending powers.',
        stats: [
            { subject: 'Power', A: 100, fullMark: 100 },
            { subject: 'Speed', A: 95, fullMark: 100 },
            { subject: 'Versatility', A: 90, fullMark: 100 },
            { subject: 'Defense', A: 85, fullMark: 100 },
            { subject: 'Awakening', A: 100, fullMark: 100 },
            { subject: 'Range', A: 80, fullMark: 100 },
        ],
    },
    {
        id: 'OpeOpe',
        name: 'Ope Ope no Mi',
        type: 'Paramecia',
        user: 'Trafalgar D. Water Law',
        desc: 'Allows the user to create a spherical space or "room" where the user has complete control over the placement and orientation.',
        stats: [
            { subject: 'Power', A: 85, fullMark: 100 },
            { subject: 'Speed', A: 90, fullMark: 100 },
            { subject: 'Versatility', A: 100, fullMark: 100 },
            { subject: 'Defense', A: 75, fullMark: 100 },
            { subject: 'Awakening', A: 95, fullMark: 100 },
            { subject: 'Range', A: 95, fullMark: 100 },
        ],
    },
    {
        id: 'MeraMera',
        name: 'Mera Mera no Mi',
        type: 'Logia',
        user: 'Sabo (formerly Ace)',
        desc: 'Allows the user to create, control, and transform into fire at will.',
        stats: [
            { subject: 'Power', A: 95, fullMark: 100 },
            { subject: 'Speed', A: 85, fullMark: 100 },
            { subject: 'Versatility', A: 80, fullMark: 100 },
            { subject: 'Defense', A: 88, fullMark: 100 },
            { subject: 'Awakening', A: 60, fullMark: 100 },
            { subject: 'Range', A: 90, fullMark: 100 },
        ],
    },
];

const DevilFruitTerminal = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [selectedFruit, setSelectedFruit] = useState(DEVIL_FRUITS[0]);

    const filteredFruits = DEVIL_FRUITS.filter((fruit) => {
        const matchesSearch = fruit.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'All' || fruit.type.includes(filterType);
        return matchesSearch && matchesType;
    });

    return (
        <div className="flex flex-col lg:flex-row gap-8 min-h-[600px] border border-[var(--color-accent)] bg-black/80 rounded-sm glass-panel font-mono overflow-hidden neon-border">

            {/* Sidebar Terminal Log / Search */}
            <div className="lg:w-1/3 flex flex-col border-r border-[#222]">

                {/* Terminal Header */}
                <div className="bg-[var(--color-accent)] text-black font-orbitron font-bold uppercase p-3 flex justify-between items-center">
                    <span>SYS_DB&gt; AKUMA_NO_MI</span>
                    <span className="animate-pulse">_</span>
                </div>

                <div className="p-4 flex-grow flex flex-col space-y-4">
                    <div className="flex flex-col space-y-2">
                        <label className="text-xs text-[var(--color-accent)] uppercase">Query:</label>
                        <input
                            type="text"
                            className="bg-transparent border border-[#333] p-2 text-[var(--color-neon-blue)] focus:outline-none focus:border-[var(--color-neon-blue)] placeholder-[#444] font-orbitron transition-colors"
                            placeholder="ENTER UID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex border border-[#333] rounded-sm overflow-hidden">
                        {['All', 'Paramecia', 'Logia', 'Zoan'].map(type => (
                            <button
                                key={type}
                                className={`flex-1 py-2 text-xs uppercase font-orbitron transition-colors ${filterType === type ? 'bg-[#333] text-[var(--color-neon-blue)]' : 'hover:bg-[#111] text-[#666]'}`}
                                onClick={() => setFilterType(type)}
                            >
                                {type}
                            </button>
                        ))}
                    </div>

                    <div className="flex-grow overflow-y-auto mt-4 space-y-2 max-h-[400px]">
                        {filteredFruits.map((fruit, idx) => (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                key={fruit.id}
                                onClick={() => setSelectedFruit(fruit)}
                                className={`p-3 cursor-pointer border-l-2 text-sm transition-all duration-200 ${selectedFruit.id === fruit.id ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-white' : 'border-[#333] hover:border-[var(--color-neon-blue)] hover:bg-[#111] text-[#888]'}`}
                            >
                                <div className="font-orbitron font-bold uppercase mb-1">{fruit.name}</div>
                                <div className="flex justify-between text-xs font-mono">
                                    <span className="text-[var(--color-neon-blue)]">{fruit.type}</span>
                                    <span className="opacity-50">UID:{idx.toString().padStart(4, '0')}</span>
                                </div>
                            </motion.div>
                        ))}
                        {filteredFruits.length === 0 && (
                            <div className="text-red-500 font-mono text-sm uppercase text-center mt-10 glitch-effect">
                                [!] DATA_NOT_FOUND
                            </div>
                        )}
                    </div>

                </div>
            </div>

            {/* Main Display Area */}
            <div className="lg:w-2/3 p-6 flex flex-col relative overflow-hidden bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-black/80 via-black to-[#050505]">
                <div className="absolute inset-0 scanlines z-0" />

                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedFruit.id}
                        initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                        transition={{ duration: 0.4 }}
                        className="relative z-10 flex flex-col h-full"
                    >
                        <div className="flex justify-between items-start border-b border-[#333] pb-4 mb-6">
                            <div>
                                <h2 className="text-3xl font-orbitron font-bold text-[var(--color-accent)] uppercase glitch-effect neon-text mb-2">
                                    {selectedFruit.name}
                                </h2>
                                <div className="flex items-center space-x-4 font-mono text-sm">
                                    <span className="px-2 py-1 bg-[#111] border border-[var(--color-neon-blue)] text-[var(--color-neon-blue)] uppercase">
                                        CLASS: {selectedFruit.type}
                                    </span>
                                    <span className="text-[#888]">
                                        USER: <span className="text-white">{selectedFruit.user}</span>
                                    </span>
                                </div>
                            </div>
                            <div className="text-right flex flex-col items-end">
                                <div className="w-16 h-16 border border-[#333] flex items-center justify-center font-orbitron text-[var(--color-accent)] opacity-50 bg-[#111] mb-2">
                                    UID<br />{selectedFruit.id.substring(0, 3).toUpperCase()}
                                </div>
                            </div>
                        </div>

                        <p className="text-[#ccc] text-sm leading-relaxed mb-6 border-l-2 border-[#555] pl-4">
                            &gt; {selectedFruit.desc}
                        </p>

                        {/* Radar Chart Area */}
                        <div className="flex-grow w-full min-h-[300px] relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={selectedFruit.stats}>
                                    <PolarGrid stroke="#333" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 12, fontFamily: 'monospace' }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                    <Radar
                                        name={selectedFruit.name}
                                        dataKey="A"
                                        stroke="var(--color-accent)"
                                        fill="var(--color-accent)"
                                        fillOpacity={0.4}
                                        isAnimationActive={true}
                                        animationDuration={1500}
                                        animationEasing="ease-out"
                                    />
                                </RadarChart>
                            </ResponsiveContainer>

                            {/* Decorative background for chart */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="w-48 h-48 rounded-full border border-[var(--color-accent)] opacity-20 animate-spin-slow"></div>
                                <div className="absolute w-32 h-32 rounded-full border border-[var(--color-neon-blue)] opacity-20 animate-reverse-spin"></div>
                            </div>
                        </div>

                    </motion.div>
                </AnimatePresence>
            </div>

        </div>
    );
};

export default DevilFruitTerminal;
