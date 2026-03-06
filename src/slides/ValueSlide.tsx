import SlideWrapper from '../components/SlideWrapper';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Zap, Calendar, CalendarDays, Mail, FileText, Webhook, BarChart3, Cpu, Upload, Table2, KanbanSquare, CalendarCheck } from 'lucide-react';

const SCENARIOS = [
    {
        label: 'Day',
        icon: <Zap size={16} />,
        tagline: '1 shoot day, full ops',
        totalTokens: 20_100,
        totalCost: 0.09,
        breakdown: [
            { label: 'Morning Diagnostic Email', tokens: 4_200, icon: <Mail size={14} />, color: '#60A5FA' },
            { label: 'Smart Production Forms ×4', tokens: 5_800, icon: <FileText size={14} />, color: '#10B981' },
            { label: 'Drive Webhook Matching ×8', tokens: 7_200, icon: <Webhook size={14} />, color: '#A78BFA' },
            { label: 'Pipeline Alerts & GHL ×5', tokens: 2_900, icon: <Zap size={14} />, color: '#F59E0B' },
        ],
    },
    {
        label: 'Week',
        icon: <Calendar size={16} />,
        tagline: '5 shoot days + 2 light admin days',
        totalTokens: 115_000,
        totalCost: 0.54,
        breakdown: [
            { label: 'Morning Diagnostics ×7', tokens: 29_400, icon: <Mail size={14} />, color: '#60A5FA' },
            { label: 'Smart Production Forms ×20', tokens: 29_000, icon: <FileText size={14} />, color: '#10B981' },
            { label: 'Drive Webhooks ×40', tokens: 36_000, icon: <Webhook size={14} />, color: '#A78BFA' },
            { label: 'Weekly Analytics Summary', tokens: 5_000, icon: <BarChart3 size={14} />, color: '#F59E0B' },
            { label: 'Pipeline Alerts & GHL', tokens: 15_600, icon: <Zap size={14} />, color: '#DF3DE3' },
        ],
    },
    {
        label: 'Month',
        icon: <CalendarDays size={16} />,
        tagline: '22 shoot days, full production cycle',
        totalTokens: 480_000,
        totalCost: 2.26,
        breakdown: [
            { label: 'Morning Diagnostics ×30', tokens: 126_000, icon: <Mail size={14} />, color: '#60A5FA' },
            { label: 'Smart Production Forms ×88', tokens: 127_600, icon: <FileText size={14} />, color: '#10B981' },
            { label: 'Drive Webhooks ×176', tokens: 158_400, icon: <Webhook size={14} />, color: '#A78BFA' },
            { label: 'Monthly Report Generation', tokens: 8_000, icon: <BarChart3 size={14} />, color: '#F59E0B' },
            { label: 'Pipeline Alerts & GHL', tokens: 60_000, icon: <Zap size={14} />, color: '#DF3DE3' },
        ],
    },
];

const QUALITIES = [
    { label: 'Zero idle cost', detail: 'Engine only fires on events — nothing running 24/7' },
    { label: 'Ops Coordinator', detail: 'Equivalent to $110–165/day of manual coordinator work' },
    { label: 'Sub-2s latency', detail: 'All AI calls fire and complete inside webhook timeouts' },
];

function formatTokens(n: number) {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
    return n.toString();
}

export default function ValueSlide() {
    const [activeScenario, setActiveScenario] = useState(0);
    const scenario = SCENARIOS[activeScenario];
    const maxTokens = scenario.breakdown.reduce((a, b) => a + b.tokens, 0);

    return (
        <SlideWrapper className="items-center justify-center">
            {/* Title */}
            <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-6"
            >
                <h2 className="text-[40px] md:text-[56px] font-black uppercase leading-none tracking-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] via-primary to-[#A78BFA]">
                        ROI &amp; VALUE
                    </span>
                </h2>
                <p className="text-muted text-sm mt-2 max-w-lg mx-auto">
                    What it costs to run a fully-automated creative studio ops engine
                </p>
            </motion.div>

            {/* Main Grid */}
            <div className="w-full max-w-6xl grid grid-cols-5 gap-5">

                {/* Left: Scenario picker + breakdown */}
                <div className="col-span-3 flex flex-col gap-4">
                    {/* Scenario Tabs */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="flex gap-2"
                    >
                        {SCENARIOS.map((s, i) => (
                            <button
                                key={i}
                                tabIndex={-1}
                                onClick={(e) => { e.stopPropagation(); setActiveScenario(i); }}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all border ${activeScenario === i
                                    ? 'bg-primary/20 border-primary text-foreground shadow-[0_0_12px_-4px_rgba(99,102,241,0.8)]'
                                    : 'border-[#152A53] text-muted hover:border-white/20 hover:text-foreground'
                                    }`}
                            >
                                {s.icon}
                                {s.label}
                            </button>
                        ))}
                    </motion.div>

                    {/* Scenario Card */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeScenario}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.25 }}
                            className="bg-[#0E0E0E]/90 border border-[#152A53] rounded-2xl p-5 flex flex-col gap-4"
                        >
                            {/* Header row */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="text-xs text-muted uppercase tracking-widest font-bold">{scenario.tagline}</span>
                                    <div className="flex items-end gap-3 mt-1">
                                        <span className="text-4xl font-black text-[#10B981]">${scenario.totalCost.toFixed(2)}</span>
                                        <span className="text-sm text-muted mb-1">est. Claude API cost</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs text-muted uppercase tracking-widest font-bold mb-1">Total Tokens</div>
                                    <div className="font-black text-2xl font-mono text-foreground">{formatTokens(scenario.totalTokens)}</div>
                                    <div className="text-[10px] text-muted/60 mt-0.5">Sonnet 4.6 — $3/$15 per 1M</div>
                                </div>
                            </div>

                            {/* Token breakdown bars */}
                            <div className="space-y-2.5">
                                {scenario.breakdown.map((item, i) => {
                                    const pct = (item.tokens / maxTokens) * 100;
                                    return (
                                        <motion.div
                                            key={item.label}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.05 * i }}
                                        >
                                            <div className="flex items-center justify-between mb-1">
                                                <div className="flex items-center gap-1.5" style={{ color: item.color }}>
                                                    {item.icon}
                                                    <span className="text-xs font-semibold text-foreground/80">{item.label}</span>
                                                </div>
                                                <span className="font-mono text-xs text-muted">{formatTokens(item.tokens)}</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${pct}%` }}
                                                    transition={{ delay: 0.1 + 0.05 * i, duration: 0.6, ease: 'easeOut' }}
                                                    className="h-full rounded-full"
                                                    style={{ backgroundColor: item.color }}
                                                />
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Cost model note */}
                            <div className="text-[10px] text-muted/50 font-mono border-t border-white/5 pt-3">
                                70% input × $3/1M + 30% output × $15/1M — event-driven, no idle compute
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Quality callouts */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="grid grid-cols-3 gap-2"
                    >
                        {QUALITIES.map((q, i) => (
                            <div key={i} className="bg-[#0E0E0E]/70 border border-[#152A53] rounded-xl p-3 hover:border-[#10B981]/30 transition-colors">
                                <div className="text-xs font-black text-[#10B981] mb-1">{q.label}</div>
                                <p className="text-[11px] text-muted leading-snug">{q.detail}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Right: Devyn's data input touchpoints */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="col-span-2 flex flex-col gap-3"
                >
                    <div className="text-xs text-muted uppercase tracking-widest font-bold flex items-center gap-2">
                        <Cpu size={12} className="text-primary" />
                        DATA INPUT
                    </div>

                    {/* Dashboard shell */}
                    <div className="flex-1 bg-[#080808] border border-[#152A53] rounded-2xl overflow-hidden shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]">
                        {/* Browser chrome */}
                        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[#152A53] bg-[#0E0E0E]">
                            <div className="w-2 h-2 rounded-full bg-[#FF5F57]" />
                            <div className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
                            <div className="w-2 h-2 rounded-full bg-[#28C840]" />
                            <span className="ml-2 text-[10px] font-mono text-muted/60">ops.devisionmedia.com</span>
                        </div>

                        {/* Input touchpoints list */}
                        <div className="p-3 space-y-2">
                            {[
                                {
                                    icon: <FileText size={13} />,
                                    color: '#10B981',
                                    view: 'Smart Production Form',
                                    action: 'Field crew checks in/out on-site',
                                    result: 'Shoot data → Supabase → Dashboard KPIs',
                                    tag: '?token=HMAC',
                                },
                                {
                                    icon: <Table2 size={13} />,
                                    color: '#60A5FA',
                                    view: 'Admin → CSV Importer',
                                    action: 'Devyn drops a .csv of clients, shoots, or content',
                                    result: 'Bulk rows inserted, query cache invalidated',
                                    tag: '50 rows / batch',
                                },
                                {
                                    icon: <KanbanSquare size={13} />,
                                    color: '#A78BFA',
                                    view: 'Pipeline → Kanban',
                                    action: 'Devyn drags a card to a new stage',
                                    result: 'pipeline_stage updated in Supabase, GHL notified',
                                    tag: 'optimistic update',
                                },
                                {
                                    icon: <Upload size={13} />,
                                    color: '#F59E0B',
                                    view: 'Google Drive → Posted folder',
                                    action: 'Editor drops final file into Drive',
                                    result: 'Webhook fires → card moves to Posted column',
                                    tag: 'drive_file_id',
                                },
                                {
                                    icon: <CalendarCheck size={13} />,
                                    color: '#DF3DE3',
                                    view: 'Google Calendar two-way sync',
                                    action: 'Devyn adds/edits an event in Calendar',
                                    result: 'Shoot row synced back to dashboard in seconds',
                                    tag: 'bi-directional',
                                },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.25 + i * 0.08 }}
                                    className="bg-[#0A0A0A] border border-[#152A53] rounded-xl p-2.5 hover:border-white/10 transition-colors"
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        <div className="shrink-0" style={{ color: item.color }}>{item.icon}</div>
                                        <span className="text-[10px] font-black text-foreground">{item.view}</span>
                                        <span className="ml-auto font-mono text-[8px] bg-white/5 text-muted/60 px-1.5 py-0.5 rounded ring-1 ring-white/5 shrink-0">{item.tag}</span>
                                    </div>
                                    <p className="text-[9px] text-muted leading-snug pl-5">{item.action}</p>
                                    <div className="flex items-center gap-1 mt-1 pl-5">
                                        <span className="text-[8px] text-muted/40">→</span>
                                        <span className="text-[9px] font-semibold" style={{ color: item.color }}>{item.result}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom callout */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="border border-[#10B981]/40 bg-[#10B981]/5 px-4 py-2.5 rounded-xl text-xs text-[#10B981] font-semibold leading-snug"
                    >
                        Every input Devyn makes — form, drag, upload, or calendar edit — flows directly into the live dashboard. No double entry. No lag.
                    </motion.div>
                </motion.div>

            </div>
        </SlideWrapper>
    );
}
