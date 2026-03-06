import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { Layers, AlertTriangle, Video, Image, Clock } from 'lucide-react';

const columns = [
    { key: 'Pre-Production', short: 'Pre-Prod', color: 'text-muted/70', bg: 'bg-white/5', count: 5 },
    { key: 'Production', short: 'Production', color: 'text-blue-400', bg: 'bg-blue-500/10', count: 3 },
    { key: 'Post-Production', short: 'Post-Prod', color: 'text-secondary', bg: 'bg-secondary/10', count: 6, warn: true },
    { key: 'QA Review', short: 'QA Review', color: 'text-yellow-400', bg: 'bg-yellow-500/10', count: 2 },
    { key: 'Posted', short: 'Posted ✓', color: 'text-success', bg: 'bg-success/10', count: 12 },
];

const kanbanCards = [
    { title: 'BMW Tygervalley — CPO', type: 'Video', daysIn: 2, col: 1, assignee: 'A' },
    { title: 'Audi V&A — Team Feature', type: 'Photo', daysIn: 1, col: 2, assignee: 'D' },
    { title: 'Mercedes — Service Bay', type: 'Video', daysIn: 4, col: 2, assignee: 'J', overdue: true },
    { title: 'VW — New Arrivals', type: 'Video', daysIn: 0, col: 3, assignee: 'L' },
];

const tips = [
    { label: 'Drag a card', detail: 'Drag any card left or right to move it to the next stage. Changes save instantly.', color: 'text-primary', bg: 'bg-primary/5 border-primary/20' },
    { label: 'Red card = overdue', detail: 'If the due date shows in red, the item has passed its SLA. Ping the editor or reassign.', color: 'text-destructive', bg: 'bg-destructive/5 border-destructive/20' },
    { label: 'Post-Prod bottleneck', detail: 'If Post-Production has 5+ items stalled >48hrs, a bottleneck alert appears above the board.', color: 'text-yellow-400', bg: 'bg-yellow-400/5 border-yellow-400/20' },
];

export default function UATPipelineSOPSlide() {
    return (
        <SlideWrapper>
            <div className="grid grid-cols-[1fr_2fr] gap-10 items-start h-full">
                {/* Left */}
                <div className="pt-2">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-[#10B981] text-xs font-bold tracking-widest uppercase bg-[#10B981]/10 border border-[#10B981]/30 px-4 py-1.5 rounded-full mb-5"
                    >
                        View 3 — Pipeline
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[48px] font-black leading-tight tracking-tight mb-5"
                    >
                        TRACK<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-secondary">EVERY<br />PIECE OF<br />CONTENT</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-sm text-muted leading-relaxed mb-5"
                    >
                        5 stages from brief to posted. Drag-and-drop cards as work progresses. The board shows who owns what and which items are behind.
                    </motion.p>

                    <div className="space-y-2.5">
                        {tips.map((tip, i) => (
                            <motion.div
                                key={tip.label}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.08 }}
                                className={`border rounded-xl px-3.5 py-2.5 ${tip.bg}`}
                            >
                                <div className={`text-[10px] font-bold ${tip.color} mb-0.5`}>{tip.label}</div>
                                <div className="text-[11px] text-muted leading-snug">{tip.detail}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right — Kanban mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15, duration: 0.5 }}
                    className="bg-card border border-border rounded-2xl overflow-hidden shadow-[0_0_60px_-20px_rgba(16,185,129,0.25)]"
                >
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Layers size={13} className="text-[#10B981]" />
                            <span className="text-xs font-bold">Pipeline — March 2026</span>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            {[
                                { label: 'Total', val: '28' },
                                { label: 'In QA', val: '2' },
                                { label: 'Oldest QA', val: '3d' },
                                { label: 'Posted', val: '12' },
                            ].map(m => (
                                <div key={m.label} className="bg-[#0A0A1A] border border-border rounded-lg px-2 py-1 text-center">
                                    <div className="text-[7px] text-muted">{m.label}</div>
                                    <div className="text-[10px] font-black text-foreground">{m.val}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottleneck alert */}
                    <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="mx-4 mt-3 flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-3 py-2"
                    >
                        <AlertTriangle size={11} className="text-yellow-500 shrink-0" />
                        <span className="text-[10px] text-yellow-400">Post-Production bottleneck detected — 6 items stalled &gt;48hrs. Consider reassigning edits.</span>
                    </motion.div>

                    {/* Kanban columns */}
                    <div className="p-3 flex gap-2 overflow-x-auto">
                        {columns.map((col, ci) => (
                            <div key={col.key} className="flex-1 min-w-0">
                                <div className={`flex items-center justify-between mb-2 px-1`}>
                                    <div className={`text-[9px] font-bold uppercase tracking-wider ${col.color}`}>{col.short}</div>
                                    <div className={`text-[8px] font-black px-1.5 py-0.5 rounded-full ${col.bg} ${col.color}`}>{col.count}</div>
                                </div>
                                <div className={`min-h-[140px] ${col.bg} rounded-xl p-1.5 border border-white/5 ${col.warn ? 'border-yellow-500/20' : ''} space-y-1.5`}>
                                    {kanbanCards
                                        .filter(c => c.col === ci)
                                        .map((card, i) => (
                                            <motion.div
                                                key={card.title}
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 0.35 + i * 0.07 + ci * 0.05 }}
                                                className={`bg-card border rounded-lg p-2 cursor-grab ${card.overdue ? 'border-destructive/40' : 'border-border'}`}
                                            >
                                                <div className="text-[9px] font-semibold leading-snug mb-1.5 line-clamp-2">{card.title}</div>
                                                <div className="flex items-center justify-between">
                                                    <div className={`flex items-center gap-1 text-[7px] font-bold px-1.5 py-0.5 rounded-full ${card.type === 'Video' ? 'text-primary bg-primary/10' : 'text-blue-400 bg-blue-400/10'}`}>
                                                        {card.type === 'Video' ? <Video size={7} /> : <Image size={7} />}
                                                        {card.type}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <div className={`text-[7px] flex items-center gap-0.5 ${card.overdue ? 'text-destructive' : 'text-muted/60'}`}>
                                                            <Clock size={7} />
                                                            {card.daysIn}d
                                                        </div>
                                                        <div className="w-4 h-4 rounded-full bg-secondary/30 border border-secondary/50 text-[7px] font-bold flex items-center justify-center text-secondary">{card.assignee}</div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </SlideWrapper>
    );
}
