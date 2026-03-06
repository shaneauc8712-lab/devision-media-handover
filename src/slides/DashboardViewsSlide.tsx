import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { BarChart3, Calendar, Layers, Users, Bell, TrendingUp } from 'lucide-react';

/* ─── Mini view thumbnails ─────────────────────────────────────────────── */

function OverviewMini() {
    const cards = [
        { label: 'Utilization', value: '87%', color: 'text-yellow-400' },
        { label: 'Active Shoots', value: '12', color: 'text-primary' },
        { label: 'Pending Edits', value: '7', color: 'text-secondary' },
        { label: 'Avg Turnaround', value: '2.4d', color: 'text-success' },
    ];
    return (
        <div className="grid grid-cols-2 gap-1">
            {cards.map(c => (
                <div key={c.label} className="bg-white/5 rounded px-1.5 py-1">
                    <div className="text-[7px] text-muted leading-none mb-0.5">{c.label}</div>
                    <div className={`text-[10px] font-bold ${c.color}`}>{c.value}</div>
                </div>
            ))}
        </div>
    );
}

function ScheduleMini() {
    const events = [2, 0, 3, 1, 2, 0, 1];
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    return (
        <div>
            <div className="grid grid-cols-7 gap-0.5 mb-1">
                {days.map((d, i) => <div key={i} className="text-[7px] text-muted text-center">{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-0.5">
                {events.map((count, i) => (
                    <div key={i} className={`rounded py-1 text-[7px] text-center font-bold ${count > 0 ? 'bg-primary/40 text-primary' : 'bg-white/5 text-muted/40'}`}>
                        {count > 0 ? count : '·'}
                    </div>
                ))}
            </div>
            <div className="mt-1.5 space-y-0.5">
                {['BMW Tygervalley', 'Mercedes Stel.'].map((n, i) => (
                    <div key={i} className="flex items-center gap-1">
                        <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${i === 0 ? 'bg-blue-400' : 'bg-success'}`} />
                        <div className="text-[8px] text-muted truncate">{n}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function PipelineMini() {
    const stages = [
        { name: 'Pre', count: 5, color: 'bg-white/20' },
        { name: 'Prod', count: 3, color: 'bg-blue-500/50' },
        { name: 'Post', count: 4, color: 'bg-secondary/50' },
        { name: 'QA', count: 2, color: 'bg-yellow-500/50' },
        { name: '✓', count: 8, color: 'bg-success/50' },
    ];
    return (
        <div className="flex gap-1 h-full">
            {stages.map(s => (
                <div key={s.name} className="flex-1 flex flex-col gap-0.5">
                    <div className="text-[7px] text-muted text-center mb-0.5">{s.name}</div>
                    <div className={`${s.color} rounded px-0.5 py-1 flex items-center justify-center`}>
                        <span className="text-[9px] font-bold text-white">{s.count}</span>
                    </div>
                    {s.count > 2 && (
                        <div className="bg-white/10 rounded h-1 w-full" />
                    )}
                </div>
            ))}
        </div>
    );
}

function TeamMini() {
    const members = [
        { name: 'Altus', pct: 85, color: 'bg-yellow-500' },
        { name: 'Jordan', pct: 60, color: 'bg-success' },
        { name: 'Lance', pct: 97, color: 'bg-destructive' },
    ];
    return (
        <div className="space-y-1.5">
            {members.map(m => (
                <div key={m.name} className="flex items-center gap-1.5">
                    <div className="text-[8px] text-muted w-8 shrink-0">{m.name}</div>
                    <div className="flex-1 bg-white/10 rounded-full h-1.5">
                        <div className={`${m.color} rounded-full h-1.5`} style={{ width: `${m.pct}%` }} />
                    </div>
                    <div className="text-[7px] text-muted w-6">{m.pct}%</div>
                </div>
            ))}
        </div>
    );
}

function AlertsMini() {
    const alerts = [
        { type: 'CRIT', msg: 'Altus at 97% quota', dot: 'bg-destructive' },
        { type: 'WARN', msg: 'Jordan nearing 80%', dot: 'bg-yellow-500' },
        { type: 'INFO', msg: 'Drive watch renewed', dot: 'bg-blue-400' },
    ];
    return (
        <div className="space-y-1.5">
            {alerts.map((a, i) => (
                <div key={i} className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${a.dot}`} />
                    <div className="text-[8px] font-bold text-muted/80 w-6 shrink-0">{a.type}</div>
                    <div className="text-[8px] text-muted truncate">{a.msg}</div>
                </div>
            ))}
        </div>
    );
}

function OveragesMini() {
    const clients = [
        { name: 'BMW', pct: 120, label: 'OVER', color: 'bg-destructive' },
        { name: 'Audi', pct: 88, label: 'NEAR', color: 'bg-yellow-500' },
        { name: 'Merc', pct: 50, label: 'OK', color: 'bg-success' },
    ];
    return (
        <div className="space-y-1.5">
            {clients.map(c => (
                <div key={c.name} className="flex items-center gap-1.5">
                    <div className="text-[8px] text-muted w-7 shrink-0">{c.name}</div>
                    <div className="flex-1 bg-white/10 rounded-full h-2 overflow-hidden">
                        <div className={`${c.color} h-2 rounded-full`} style={{ width: `${Math.min(c.pct, 100)}%` }} />
                    </div>
                    <div className={`text-[7px] font-bold w-8 text-right ${c.pct > 100 ? 'text-destructive' : c.pct > 80 ? 'text-yellow-500' : 'text-success'}`}>
                        {c.label}
                    </div>
                </div>
            ))}
        </div>
    );
}

/* ─── Main Slide ─────────────────────────────────────────────────────────── */

const views = [
    { name: 'Overview', icon: BarChart3, color: 'text-primary border-primary/30', Mini: OverviewMini, desc: 'KPIs, utilization & trend charts' },
    { name: 'Schedule', icon: Calendar, color: 'text-secondary border-secondary/30', Mini: ScheduleMini, desc: 'Shoot calendar & scope grid' },
    { name: 'Pipeline', icon: Layers, color: 'text-[#10B981] border-[#10B981]/30', Mini: PipelineMini, desc: 'Drag-and-drop Kanban board' },
    { name: 'Team', icon: Users, color: 'text-yellow-400 border-yellow-400/30', Mini: TeamMini, desc: 'Workload matrix & quotas' },
    { name: 'Alerts', icon: Bell, color: 'text-destructive border-destructive/30', Mini: AlertsMini, desc: 'Critical warnings & flags' },
    { name: 'Overages', icon: TrendingUp, color: 'text-pink-400 border-pink-400/30', Mini: OveragesMini, desc: 'Revenue risk & quota tracking' },
];

export default function DashboardViewsSlide() {
    return (
        <SlideWrapper>
            <div className="grid grid-cols-[1fr_1.6fr] gap-12 items-center h-full">
                {/* Left */}
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-primary text-xs font-bold tracking-widest uppercase bg-primary/10 border border-primary/30 px-4 py-1.5 rounded-full mb-6"
                    >
                        HQ Dashboard
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[52px] font-black leading-tight tracking-tight mb-6"
                    >
                        6 VIEWS.<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">ONE COMMAND<br />CENTER.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-base text-muted leading-relaxed mb-8"
                    >
                        Every view is filterable by team member via URL params. Devyn can see the full picture or zoom into any crew member's data with a single click.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex items-center gap-3 text-xs text-muted bg-border/20 border border-border rounded-xl px-4 py-3"
                    >
                        <div className="w-2 h-2 rounded-full bg-success animate-pulse shrink-0" />
                        <span>
                            Filter by member: <span className="text-secondary font-mono text-[11px]">?member=&#123;id&#125;</span> persists across all views &amp; browser navigation
                        </span>
                    </motion.div>
                </div>

                {/* Right — 2×3 grid */}
                <div className="grid grid-cols-3 gap-3">
                    {views.map((view, i) => (
                        <motion.div
                            key={view.name}
                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ delay: 0.08 * i, duration: 0.4 }}
                            className={`bg-card border rounded-xl p-3.5 hover:scale-[1.02] transition-transform cursor-default ${view.color.split(' ')[1] ? `border-[${view.color.split(' ')[1]}]` : 'border-border'}`}
                        >
                            {/* Header */}
                            <div className="flex items-center gap-2 mb-2">
                                <view.icon size={14} className={view.color.split(' ')[0]} />
                                <span className="text-xs font-bold">{view.name}</span>
                            </div>
                            <div className="text-[10px] text-muted mb-3 leading-snug">{view.desc}</div>

                            {/* Mini screen */}
                            <div className="bg-black/40 rounded-lg p-2 border border-white/5">
                                <view.Mini />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </SlideWrapper>
    );
}
