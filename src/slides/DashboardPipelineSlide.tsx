import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { GripVertical, User } from 'lucide-react';

/* ─── Types ──────────────────────────────────────────────────────────────── */

interface KanbanCard {
    client: string;
    title: string;
    assignee: string;
    tag: string;
    tagColor: string;
}

interface Column {
    id: string;
    label: string;
    dot: string;
    accentText: string;
    cards: KanbanCard[];
}

/* ─── Data ───────────────────────────────────────────────────────────────── */

const columns: Column[] = [
    {
        id: 'pre',
        label: 'Pre-Production',
        dot: 'bg-white/40',
        accentText: 'text-foreground/60',
        cards: [
            { client: 'BMW', title: 'Tygervalley March Shoot', assignee: 'Altus', tag: 'Video', tagColor: 'bg-blue-500/20 text-blue-300' },
            { client: 'Audi', title: 'Waterfront Product Reel', assignee: 'Jordan', tag: 'Video', tagColor: 'bg-blue-500/20 text-blue-300' },
        ],
    },
    {
        id: 'prod',
        label: 'Production',
        dot: 'bg-blue-400',
        accentText: 'text-blue-400',
        cards: [
            { client: 'Mercedes', title: 'Stellenbosch Launch Film', assignee: 'Lance', tag: 'Video', tagColor: 'bg-blue-500/20 text-blue-300' },
        ],
    },
    {
        id: 'post',
        label: 'Post-Production',
        dot: 'bg-secondary',
        accentText: 'text-secondary',
        cards: [
            { client: 'BMW', title: 'Cape Town Series Edit', assignee: 'Jordan', tag: 'Edit', tagColor: 'bg-secondary/20 text-secondary' },
            { client: 'Kia', title: 'Showroom Walkthrough', assignee: 'Altus', tag: 'Edit', tagColor: 'bg-secondary/20 text-secondary' },
        ],
    },
    {
        id: 'qa',
        label: 'QA Review',
        dot: 'bg-yellow-400',
        accentText: 'text-yellow-400',
        cards: [
            { client: 'Audi', title: 'R8 Feature Review', assignee: 'Devon', tag: 'QA', tagColor: 'bg-yellow-500/20 text-yellow-300' },
        ],
    },
    {
        id: 'posted',
        label: 'Posted',
        dot: 'bg-success',
        accentText: 'text-success',
        cards: [
            { client: 'BMW', title: 'X5 Lifestyle Reel', assignee: 'Altus', tag: '✓ Live', tagColor: 'bg-success/20 text-success' },
            { client: 'Mercedes', title: 'AMG Launch Clip', assignee: 'Jordan', tag: '✓ Live', tagColor: 'bg-success/20 text-success' },
            { client: 'Toyota', title: 'Hilux Campaign', assignee: 'Lance', tag: '✓ Live', tagColor: 'bg-success/20 text-success' },
        ],
    },
];

/* ─── Card Component ─────────────────────────────────────────────────────── */

function Card({ card, delay }: { card: KanbanCard; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="bg-card border border-border rounded-xl p-3 group hover:border-primary/40 transition-colors cursor-grab active:cursor-grabbing"
        >
            <div className="flex items-start justify-between mb-2">
                <div className="text-[10px] text-muted font-medium">{card.client}</div>
                <GripVertical size={11} className="text-muted/30 group-hover:text-muted/60 transition-colors mt-0.5 shrink-0" />
            </div>
            <div className="text-xs font-semibold leading-snug mb-2.5">{card.title}</div>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-[10px] text-muted">
                    <User size={10} />
                    {card.assignee}
                </div>
                <div className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${card.tagColor}`}>
                    {card.tag}
                </div>
            </div>
        </motion.div>
    );
}

/* ─── Main Slide ─────────────────────────────────────────────────────────── */

export default function DashboardPipelineSlide() {
    return (
        <SlideWrapper className="py-12">
            {/* Header */}
            <div className="flex items-end justify-between mb-6">
                <div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-[10px] text-primary font-bold tracking-widest uppercase bg-primary/10 border border-primary/30 px-3 py-1 rounded-full inline-block mb-3"
                    >
                        Pipeline View
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 }}
                        className="text-[40px] font-black leading-tight tracking-tight"
                    >
                        KANBAN CONTENT{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">PIPELINE</span>
                    </motion.h2>
                </div>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="flex items-center gap-4 text-xs text-muted"
                >
                    <div className="text-center">
                        <div className="text-xl font-black text-foreground">13</div>
                        <div>Items This Month</div>
                    </div>
                    <div className="w-px h-8 bg-border" />
                    <div className="text-center">
                        <div className="text-xl font-black text-yellow-400">1</div>
                        <div>In QA Now</div>
                    </div>
                    <div className="w-px h-8 bg-border" />
                    <div className="text-center">
                        <div className="text-xl font-black text-success">3</div>
                        <div>Posted This Week</div>
                    </div>
                </motion.div>
            </div>

            {/* Kanban board */}
            <div className="grid grid-cols-5 gap-3 flex-1">
                {columns.map((col, ci) => (
                    <motion.div
                        key={col.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.06 * ci + 0.1 }}
                        className="flex flex-col bg-card border border-border rounded-2xl overflow-hidden"
                    >
                        {/* Column header */}
                        <div className="px-3 py-3 border-b border-border flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${col.dot}`} />
                                <span className={`text-[11px] font-bold ${col.accentText}`}>{col.label}</span>
                            </div>
                            <div className="text-[11px] font-mono text-muted bg-white/5 rounded-full w-5 h-5 flex items-center justify-center">
                                {col.cards.length}
                            </div>
                        </div>

                        {/* Cards */}
                        <div className="flex-1 p-2.5 space-y-2 overflow-y-auto">
                            {col.cards.map((card, ci2) => (
                                <Card key={card.title} card={card} delay={0.1 + 0.04 * ci + 0.03 * ci2} />
                            ))}
                        </div>

                        {/* Drop zone hint */}
                        {col.id !== 'posted' && (
                            <div className="mx-2.5 mb-2.5 border border-dashed border-border/40 rounded-xl py-2 text-[9px] text-muted/30 text-center">
                                Drop here
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Footer callout */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-4 flex items-center gap-3 text-xs text-muted"
            >
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" />
                <span>Drag any card between columns — Supabase updates instantly. Optimistic UI with rollback on error.</span>
            </motion.div>
        </SlideWrapper>
    );
}
