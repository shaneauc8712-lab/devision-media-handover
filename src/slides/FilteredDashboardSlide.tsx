import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import {
    BarChart3, Calendar, Layers, Users, Bell, TrendingUp,
    Settings, X, MapPin, Clock, Video, Edit3, Crown, Camera
} from 'lucide-react';

/* ─── Mini components ─────────────────────────────────────────────────────── */

function StatCard({
    label, value, sub, color, delay,
}: {
    label: string; value: string; sub: string; color: string; delay: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="bg-card border border-border rounded-xl p-3"
        >
            <div className="text-[9px] text-muted uppercase tracking-wider mb-1">{label}</div>
            <div className={`text-lg font-black ${color}`}>{value}</div>
            <div className="text-[9px] text-muted/60 mt-0.5">{sub}</div>
        </motion.div>
    );
}

function QuotaBar({ pct, color }: { pct: number; color: string }) {
    return (
        <div className="flex-1 bg-white/10 rounded-full h-1.5 overflow-hidden">
            <div className={`h-1.5 rounded-full ${color}`} style={{ width: `${pct}%` }} />
        </div>
    );
}

/* ─── Dashboard mockup ────────────────────────────────────────────────────── */

function DashboardMockup() {
    const sidebarViews = [
        { icon: BarChart3, label: 'Overview', active: true },
        { icon: Calendar, label: 'Schedule', active: false },
        { icon: Layers, label: 'Pipeline', active: false },
        { icon: Users, label: 'Team', active: false },
        { icon: Bell, label: 'Alerts', active: false },
        { icon: TrendingUp, label: 'Overages', active: false },
    ];

    return (
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-[0_0_60px_-20px_rgba(128,103,227,0.4)] flex flex-col">
            {/* Browser chrome */}
            <div className="bg-card border-b border-border px-3 py-2 flex items-center gap-2 shrink-0">
                <div className="flex gap-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-destructive/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-success/60" />
                </div>
                <div className="flex-1 bg-[#0E0E0E] border border-border/50 rounded px-2.5 py-0.5 flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse shrink-0" />
                    <span className="text-[10px] text-muted font-mono truncate">
                        ops.devisionmedia.co.za
                        <span className="text-secondary">?member=altus-van-der-berg</span>
                    </span>
                </div>
            </div>

            {/* App shell */}
            <div className="flex flex-1 min-h-0">
                {/* Sidebar */}
                <div className="w-12 bg-[#0a0a18] border-r border-border flex flex-col items-center py-3 gap-4 shrink-0">
                    {/* Logo mark */}
                    <div className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center mb-1">
                        <span className="text-primary text-[8px] font-black">D</span>
                    </div>
                    {sidebarViews.map(v => (
                        <div
                            key={v.label}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${v.active
                                ? 'bg-primary/20 border border-primary/50'
                                : 'hover:bg-white/5'
                                }`}
                            title={v.label}
                        >
                            <v.icon size={14} className={v.active ? 'text-primary' : 'text-muted/50'} />
                        </div>
                    ))}
                    <div className="mt-auto">
                        <Settings size={13} className="text-muted/30" />
                    </div>
                </div>

                {/* Main content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Top header bar */}
                    <div className="px-4 py-2.5 border-b border-border flex items-center justify-between shrink-0">
                        <div>
                            <div className="text-[10px] font-bold text-foreground/80">Overview</div>
                            <div className="text-[9px] text-muted">March 2026 · 30-day window</div>
                        </div>
                        {/* Member filter chip */}
                        <div className="flex items-center gap-1.5 bg-secondary/15 border border-secondary/40 rounded-full px-2.5 py-1">
                            <div className="w-4 h-4 rounded-full bg-secondary/40 border border-secondary/60 text-[8px] font-bold flex items-center justify-center text-secondary">A</div>
                            <span className="text-[10px] text-secondary font-semibold">Altus van der Berg</span>
                            <X size={9} className="text-secondary/60 ml-0.5 cursor-pointer hover:text-secondary" />
                        </div>
                    </div>

                    {/* Content area */}
                    <div className="flex-1 p-3 overflow-y-auto space-y-3">
                        {/* Filter notice */}
                        <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex items-center gap-2 bg-secondary/8 border border-secondary/25 rounded-lg px-3 py-1.5"
                        >
                            <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                            <span className="text-[10px] text-secondary/80">
                                Showing data filtered to <strong>Altus van der Berg</strong> — shoots, edits & alerts assigned to him only.
                            </span>
                        </motion.div>

                        {/* KPI cards */}
                        <div className="grid grid-cols-4 gap-2">
                            <StatCard label="Shoots This Month" value="8" sub="Target: 10" color="text-primary" delay={0.35} />
                            <StatCard label="Edits This Month" value="6" sub="Target: 8" color="text-secondary" delay={0.4} />
                            <StatCard label="Utilization" value="85%" sub="At risk threshold" color="text-yellow-400" delay={0.45} />
                            <StatCard label="Avg Turnaround" value="1.8d" sub="vs 2.4d team avg" color="text-success" delay={0.5} />
                        </div>

                        {/* Quota bars */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="bg-card border border-border rounded-xl p-3 space-y-2"
                        >
                            <div className="text-[9px] text-muted font-bold uppercase tracking-wider mb-2">Monthly Quota Progress</div>
                            <div className="flex items-center gap-2">
                                <Video size={10} className="text-primary shrink-0" />
                                <span className="text-[9px] text-muted w-10 shrink-0">Shoot</span>
                                <QuotaBar pct={80} color="bg-yellow-500" />
                                <span className="text-[9px] font-mono text-muted w-8 text-right">8/10</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Edit3 size={10} className="text-secondary shrink-0" />
                                <span className="text-[9px] text-muted w-10 shrink-0">Edit</span>
                                <QuotaBar pct={75} color="bg-success" />
                                <span className="text-[9px] font-mono text-muted w-8 text-right">6/8</span>
                            </div>
                        </motion.div>

                        {/* Today's shoots */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.55 }}
                            className="bg-card border border-border rounded-xl p-3"
                        >
                            <div className="text-[9px] text-muted font-bold uppercase tracking-wider mb-2">Today's Assigned Shoots</div>
                            <div className="space-y-2">
                                {[
                                    { client: 'BMW Tygervalley', time: '06:42 AM', loc: 'Tygervalley, CPT', status: 'in_progress', dot: 'bg-success animate-pulse' },
                                    { client: 'Mercedes Stellenbosch', time: '1:30 PM', loc: 'Stellenbosch', status: 'scheduled', dot: 'bg-blue-400' },
                                ].map(shoot => (
                                    <div key={shoot.client} className="flex items-center gap-2.5">
                                        <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${shoot.dot}`} />
                                        <div className="flex-1 min-w-0">
                                            <div className="text-[10px] font-semibold truncate">{shoot.client}</div>
                                            <div className="flex items-center gap-2 text-[9px] text-muted">
                                                <span className="flex items-center gap-0.5"><Clock size={8} />{shoot.time}</span>
                                                <span className="flex items-center gap-0.5"><MapPin size={8} />{shoot.loc}</span>
                                            </div>
                                        </div>
                                        <div className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ${shoot.status === 'in_progress' ? 'bg-success/20 text-success' : 'bg-blue-400/20 text-blue-400'}`}>
                                            {shoot.status === 'in_progress' ? 'Live' : 'Upcoming'}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ─── Main Slide ─────────────────────────────────────────────────────────── */

export default function FilteredDashboardSlide() {
    return (
        <SlideWrapper>
            <div className="grid grid-cols-[1fr_1.6fr] gap-12 items-center h-full">
                {/* Left */}
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-secondary text-xs font-bold tracking-widest uppercase bg-secondary/10 border border-secondary/30 px-4 py-1.5 rounded-full mb-6"
                    >
                        From Email → Dashboard
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[48px] font-black leading-tight tracking-tight mb-6"
                    >
                        THEIR<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">PERSONAL<br />VIEW</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-base text-muted leading-relaxed mb-8"
                    >
                        When a crew member clicks <span className="text-secondary font-semibold">"View Your Dashboard"</span> in the morning email, the dashboard opens pre-filtered to their data only — their shoots, their edits, their quota progress.
                    </motion.p>

                    {/* Who sees what */}
                    <div className="space-y-3">
                        {[
                            {
                                who: 'Devyn (Owner)',
                                sees: 'Full team — every client, every crew member, all alerts',
                                color: 'border-primary/40 bg-primary/5',
                                dot: 'bg-primary',
                                icon: <Crown size={16} className="text-primary" />,
                            },
                            {
                                who: 'Altus (Videographer)',
                                sees: 'His shoots, edits, quota bars & assigned pipeline items only',
                                color: 'border-secondary/40 bg-secondary/5',
                                dot: 'bg-secondary',
                                icon: <Video size={16} className="text-secondary" />,
                            },
                            {
                                who: 'Devon (Photographer)',
                                sees: 'His shoots, photo unit counts & overage status only',
                                color: 'border-success/40 bg-success/5',
                                dot: 'bg-success',
                                icon: <Camera size={16} className="text-success" />,
                            },
                        ].map((item, i) => (
                            <motion.div
                                key={item.who}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.08 }}
                                className={`flex items-start gap-3 border rounded-xl px-4 py-3 ${item.color}`}
                            >
                                <div className="leading-none mt-0.5 shrink-0">{item.icon}</div>
                                <div>
                                    <div className="text-sm font-bold">{item.who}</div>
                                    <div className="text-xs text-muted leading-snug">{item.sees}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.55 }}
                        className="mt-5 flex items-center gap-2 text-xs text-muted"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-muted/40 shrink-0" />
                        <span>Clearing the filter restores the full team view instantly.</span>
                    </motion.div>
                </div>

                {/* Right — Dashboard mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15, duration: 0.5 }}
                    className="h-full flex items-center"
                >
                    <div className="w-full" style={{ maxHeight: 'calc(100vh - 180px)' }}>
                        <DashboardMockup />
                    </div>
                </motion.div>
            </div>
        </SlideWrapper>
    );
}
