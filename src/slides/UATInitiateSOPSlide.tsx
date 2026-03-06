import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { Calendar, Search, Grid3x3, ChevronRight, Star, Video } from 'lucide-react';

const clientCards = [
    { name: 'BMW Tygervalley', tier: 'Premium', tierColor: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10', videos: 5, status: 'In Review', statusColor: 'bg-secondary/20 text-secondary' },
    { name: 'Audi V&A', tier: 'Growth', tierColor: 'text-primary border-primary/30 bg-primary/10', videos: 3, status: 'Approved', statusColor: 'bg-success/20 text-success' },
    { name: 'Mercedes Stel.', tier: 'Standard', tierColor: 'text-muted border-border', videos: 2, status: 'Pending', statusColor: 'bg-muted/20 text-muted' },
    { name: 'VW Tygervalley', tier: 'Growth', tierColor: 'text-primary border-primary/30 bg-primary/10', videos: 4, status: 'Distributed', statusColor: 'bg-[#10B981]/20 text-[#10B981]' },
];

const steps = [
    { num: '01', label: 'Open Initiate tab', detail: "Click the Calendar icon in the sidebar. You'll see the ScopeGrid — a card per client for this month." },
    { num: '02', label: 'Click a client card', detail: 'Opens the ClientBriefCard modal. This is where you run the full creative workflow for that client.' },
    { num: '03', label: 'Enter Think Tank notes', detail: 'Type 2–3 sentences from your session. These are injected directly into the AI prompt.' },
    { num: '04', label: 'Generate Scripts', detail: 'Hit "Generate Scripts". Claude produces 60–90 sec scripts + Instagram captions for each video in ~30s.' },
];

export default function UATInitiateSOPSlide() {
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
                        View 2 — Initiate
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[48px] font-black leading-tight tracking-tight mb-5"
                    >
                        PLAN THE<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">MONTH'S<br />CONTENT</span>
                    </motion.h2>

                    <div className="space-y-3 mb-6">
                        {steps.map((s, i) => (
                            <motion.div
                                key={s.num}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + i * 0.08 }}
                                className="flex items-start gap-3"
                            >
                                <div className="w-7 h-7 rounded-xl bg-secondary/15 border border-secondary/30 text-secondary text-[10px] font-black flex items-center justify-center shrink-0">
                                    {s.num}
                                </div>
                                <div>
                                    <div className="text-sm font-bold mb-0.5">{s.label}</div>
                                    <div className="text-[11px] text-muted leading-snug">{s.detail}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.55 }}
                        className="flex items-center gap-2 text-[11px] text-muted bg-card border border-border rounded-xl px-4 py-2.5"
                    >
                        <Calendar size={12} className="text-secondary shrink-0" />
                        <span>The <strong className="text-foreground/80">CalendarGrid</strong> below the scope cards shows all shoots colour-coded by status — blue = scheduled, green = live, white = complete.</span>
                    </motion.div>
                </div>

                {/* Right — ScopeGrid mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15, duration: 0.5 }}
                    className="bg-card border border-border rounded-2xl overflow-hidden shadow-[0_0_60px_-20px_rgba(128,103,227,0.35)]"
                >
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Grid3x3 size={13} className="text-secondary" />
                            <span className="text-xs font-bold">Scope Grid — March 2026</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="bg-[#0E0E0E] border border-border rounded-lg px-2.5 py-1 flex items-center gap-1.5 text-[10px] text-muted">
                                <Search size={9} className="text-muted" />
                                <span>Search clients…</span>
                            </div>
                            <div className="bg-[#0E0E0E] border border-border rounded-lg px-2.5 py-1 text-[10px] text-muted">All tiers</div>
                        </div>
                    </div>

                    <div className="p-4">
                        {/* Summary cards */}
                        <div className="grid grid-cols-3 gap-2 mb-4">
                            {[
                                { label: 'Shoots This Week', value: '5', color: 'text-primary' },
                                { label: 'Shoots This Month', value: '22', color: 'text-secondary' },
                                { label: 'Unscheduled', value: '3', color: 'text-yellow-400' },
                            ].map(c => (
                                <div key={c.label} className="bg-card border border-border rounded-xl p-2.5">
                                    <div className="text-[8px] text-muted uppercase tracking-wider mb-1">{c.label}</div>
                                    <div className={`text-base font-black ${c.color}`}>{c.value}</div>
                                </div>
                            ))}
                        </div>

                        {/* Client cards */}
                        <div className="grid grid-cols-2 gap-2.5 mb-4">
                            {clientCards.map((c, i) => (
                                <motion.div
                                    key={c.name}
                                    initial={{ opacity: 0, scale: 0.93 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.3 + i * 0.07 }}
                                    className="bg-[#0A0A1A] border border-border rounded-xl p-3 cursor-pointer hover:border-secondary/40 transition-colors group"
                                >
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <div className="text-[11px] font-bold leading-tight group-hover:text-secondary transition-colors">{c.name}</div>
                                            <div className={`inline-flex items-center gap-1 text-[8px] font-bold px-1.5 py-0.5 rounded-full border mt-1 ${c.tierColor}`}>
                                                <Star size={7} />
                                                {c.tier}
                                            </div>
                                        </div>
                                        <ChevronRight size={12} className="text-muted/40 group-hover:text-secondary transition-colors mt-0.5" />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1 text-[9px] text-muted">
                                            <Video size={9} />
                                            <span>{c.videos} videos</span>
                                        </div>
                                        <div className={`text-[8px] font-bold px-2 py-0.5 rounded-full ${c.statusColor}`}>{c.status}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Mini calendar strip */}
                        <div className="bg-[#0A0A1A] border border-border rounded-xl p-3">
                            <div className="text-[9px] text-muted font-bold uppercase tracking-wider mb-2">March 2026 — Calendar</div>
                            <div className="grid grid-cols-7 gap-1">
                                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                                    <div key={i} className="text-[7px] text-muted/50 text-center">{d}</div>
                                ))}
                                {Array.from({ length: 28 }, (_, i) => {
                                    const hasShoot = [3, 5, 7, 10, 12, 14, 17, 19, 21].includes(i);
                                    const isLive = [5, 12].includes(i);
                                    return (
                                        <div key={i} className={`aspect-square rounded text-[7px] flex items-center justify-center font-bold ${isLive ? 'bg-success/60 text-white' : hasShoot ? 'bg-primary/30 text-primary' : 'bg-white/5 text-muted/30'}`}>
                                            {i + 1}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </SlideWrapper>
    );
}
