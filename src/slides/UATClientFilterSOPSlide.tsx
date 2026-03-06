import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { Filter, X, ChevronDown, Users, Star, BarChart3, Calendar, Layers, Bell, TrendingUp } from 'lucide-react';

const views = [
    { icon: BarChart3, label: 'Overview', active: false },
    { icon: Calendar, label: 'Initiate', active: true },
    { icon: Layers, label: 'Pipeline', active: false },
    { icon: Users, label: 'Team', active: false },
    { icon: Bell, label: 'Alerts', active: false },
    { icon: TrendingUp, label: 'Overages', active: false },
];

const clients = [
    { name: 'BMW Tygervalley', tier: 'Premium', tierColor: 'text-yellow-400' },
    { name: 'Audi V&A Waterfront', tier: 'Growth', tierColor: 'text-primary' },
    { name: 'Mercedes Stellenbosch', tier: 'Standard', tierColor: 'text-muted' },
    { name: 'VW Tygervalley', tier: 'Growth', tierColor: 'text-primary' },
];

const steps = [
    { num: '01', label: 'Click "All Clients" in the header', detail: 'A dropdown appears showing all active clients with their tier badges.' },
    { num: '02', label: 'Select any client name', detail: 'The button updates to show the client name + an X. URL updates to ?client={id}.' },
    { num: '03', label: 'Navigate freely', detail: 'Filter stays active across all 6 views and browser navigation. The URL preserves the selection.' },
    { num: '04', label: 'Combine with member filter', detail: 'Add a team member filter too — both active simultaneously. URL becomes ?client={id}&member={id}.' },
    { num: '05', label: 'Clear with X', detail: 'Click the X on the filter chip to instantly reset to "All Clients". All data returns.' },
];

export default function UATClientFilterSOPSlide() {
    return (
        <SlideWrapper>
            <div className="grid grid-cols-[1fr_1.6fr] gap-12 items-start h-full">
                {/* Left */}
                <div className="pt-2">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-secondary text-xs font-bold tracking-widest uppercase bg-secondary/10 border border-secondary/30 px-4 py-1.5 rounded-full mb-5"
                    >
                        Power Feature — Client Filter
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[48px] font-black leading-tight tracking-tight mb-5"
                    >
                        ZOOM INTO<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">ONE CLIENT<br />ACROSS THE<br />WHOLE SYSTEM</span>
                    </motion.h2>

                    <div className="space-y-3 mb-6">
                        {steps.map((s, i) => (
                            <motion.div
                                key={s.num}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + i * 0.07 }}
                                className="flex items-start gap-3"
                            >
                                <div className="w-7 h-7 rounded-xl bg-secondary/15 border border-secondary/30 text-secondary text-[10px] font-black flex items-center justify-center shrink-0">
                                    {s.num}
                                </div>
                                <div>
                                    <div className="text-[11px] font-bold mb-0.5">{s.label}</div>
                                    <div className="text-[10px] text-muted leading-snug">{s.detail}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right — Dashboard + filter mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15, duration: 0.5 }}
                    className="bg-card border border-border rounded-2xl overflow-hidden shadow-[0_0_60px_-20px_rgba(128,103,227,0.35)]"
                >
                    {/* Browser chrome */}
                    <div className="bg-card border-b border-border px-3 py-2.5 flex items-center gap-3">
                        <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-destructive/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-success/60" />
                        </div>
                        <div className="flex-1 bg-[#0E0E0E] border border-border/50 rounded px-2.5 py-0.5 text-[10px] text-muted font-mono">
                            ops.devisionmedia.co.za<span className="text-secondary">?client=bmw-tygervalley&view=initiate</span>
                        </div>
                    </div>

                    {/* App shell */}
                    <div className="flex">
                        {/* Sidebar */}
                        <div className="w-11 bg-[#0a0a18] border-r border-border flex flex-col items-center py-3 gap-3.5 shrink-0">
                            <div className="w-6 h-6 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center mb-1">
                                <span className="text-primary text-[7px] font-black">D</span>
                            </div>
                            {views.map(v => (
                                <div key={v.label} className={`w-7 h-7 rounded-lg flex items-center justify-center ${v.active ? 'bg-secondary/20 border border-secondary/50' : 'hover:bg-white/5'}`} title={v.label}>
                                    <v.icon size={13} className={v.active ? 'text-secondary' : 'text-muted/50'} />
                                </div>
                            ))}
                        </div>

                        {/* Main content */}
                        <div className="flex-1 min-w-0">
                            {/* App header with filter */}
                            <div className="px-4 py-2.5 border-b border-border flex items-center justify-between">
                                <div>
                                    <div className="text-[10px] font-bold">Initiate</div>
                                    <div className="text-[8px] text-muted">March 2026</div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {/* Active client filter chip */}
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.5 }}
                                        className="flex items-center gap-1.5 bg-secondary/15 border border-secondary/40 rounded-full px-2.5 py-1 cursor-pointer"
                                    >
                                        <Star size={8} className="text-yellow-400" />
                                        <span className="text-[10px] text-secondary font-semibold">BMW Tygervalley</span>
                                        <X size={9} className="text-secondary/60 hover:text-secondary cursor-pointer ml-0.5" />
                                    </motion.div>
                                </div>
                            </div>

                            {/* Dropdown overlay (shown open) */}
                            <div className="p-4">
                                {/* Filter notice */}
                                <motion.div
                                    initial={{ opacity: 0, y: -4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="flex items-center gap-2 bg-secondary/8 border border-secondary/25 rounded-lg px-3 py-1.5 mb-4"
                                >
                                    <Filter size={9} className="text-secondary shrink-0" />
                                    <span className="text-[10px] text-secondary/80">
                                        Showing data filtered to <strong>BMW Tygervalley</strong> across all views
                                    </span>
                                </motion.div>

                                {/* Dropdown mockup */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.96, y: -10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="bg-[#0a0a18] border border-border rounded-xl overflow-hidden shadow-xl"
                                >
                                    <div className="flex items-center gap-2 px-3 py-2 border-b border-border">
                                        <Filter size={10} className="text-muted" />
                                        <span className="text-[10px] text-muted font-semibold">Filter by Client</span>
                                        <ChevronDown size={10} className="text-muted ml-auto" />
                                    </div>
                                    <div className="divide-y divide-border">
                                        <div className="flex items-center gap-2 px-3 py-2 bg-white/5">
                                            <div className="w-1.5 h-1.5 rounded-full bg-muted/40" />
                                            <span className="text-[10px] text-muted">All Clients</span>
                                        </div>
                                        {clients.map((c, i) => (
                                            <motion.div
                                                key={c.name}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 0.45 + i * 0.05 }}
                                                className={`flex items-center gap-2 px-3 py-2 ${i === 0 ? 'bg-secondary/10' : 'hover:bg-white/5'} cursor-pointer`}
                                            >
                                                <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-secondary' : 'bg-muted/20'}`} />
                                                <span className={`text-[10px] ${i === 0 ? 'text-secondary font-semibold' : 'text-muted'} flex-1`}>{c.name}</span>
                                                <span className={`text-[8px] font-bold ${c.tierColor}`}>{c.tier}</span>
                                                {i === 0 && <div className="w-1.5 h-1.5 rounded-full bg-secondary" />}
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </SlideWrapper>
    );
}
