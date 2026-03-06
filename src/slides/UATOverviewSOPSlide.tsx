import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { BarChart3, Clock, TrendingUp, AlertTriangle, Users } from 'lucide-react';

function KPICard({ label, value, sub, color, delay }: { label: string; value: string; sub: string; color: string; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="bg-card border border-border rounded-xl p-3"
        >
            <div className="text-[9px] text-muted uppercase tracking-wider mb-1">{label}</div>
            <div className={`text-xl font-black ${color}`}>{value}</div>
            <div className="text-[9px] text-muted/60 mt-0.5">{sub}</div>
        </motion.div>
    );
}

function MiniAreaChart() {
    const points = [30, 45, 55, 48, 62, 72, 87, 80, 76, 85, 90, 87];
    const max = Math.max(...points);
    const w = 240; const h = 60;
    const pts = points.map((p, i) => `${(i / (points.length - 1)) * w},${h - (p / max) * h}`).join(' ');
    const area = `M0,${h} L${pts.split(' ').map(p => p).join(' L')} L${w},${h} Z`;
    return (
        <svg width="100%" viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
            <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#DF3DE3" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#DF3DE3" stopOpacity="0" />
                </linearGradient>
            </defs>
            <path d={area} fill="url(#areaGrad)" />
            <polyline points={pts} fill="none" stroke="#DF3DE3" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

const scanItems = [
    { icon: AlertTriangle, color: 'text-destructive', bg: 'bg-destructive/10 border-destructive/30', label: 'RED KPI', tip: 'Someone is overloaded or a deadline is at risk. Go to Alerts → resolve the Critical item.' },
    { icon: TrendingUp, color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/30', label: 'YELLOW KPI', tip: 'Watch this. Approaching threshold. Check Team view for who is near capacity.' },
    { icon: BarChart3, color: 'text-success', bg: 'bg-success/10 border-success/30', label: 'GREEN KPI', tip: 'Operations healthy. No action needed — check Pipeline for any stalled items in QA.' },
];

export default function UATOverviewSOPSlide() {
    return (
        <SlideWrapper>
            <div className="grid grid-cols-[1fr_1.5fr] gap-12 items-start h-full">
                {/* Left */}
                <div className="pt-2">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-primary text-xs font-bold tracking-widest uppercase bg-primary/10 border border-primary/30 px-4 py-1.5 rounded-full mb-5"
                    >
                        View 1 — Overview
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[48px] font-black leading-tight tracking-tight mb-5"
                    >
                        YOUR<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">DAILY<br />PULSE CHECK</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-sm text-muted leading-relaxed mb-6"
                    >
                        Open this first every morning. Four KPI cards tell you if operations are healthy — no digging required.
                    </motion.p>

                    <div className="space-y-2.5">
                        {scanItems.map((item, i) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.08 }}
                                className={`flex items-start gap-3 border rounded-xl px-3.5 py-2.5 ${item.bg}`}
                            >
                                <item.icon size={13} className={`${item.color} mt-0.5 shrink-0`} />
                                <div>
                                    <div className={`text-[10px] font-bold ${item.color} mb-0.5`}>{item.label}</div>
                                    <div className="text-[11px] text-muted leading-snug">{item.tip}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="mt-5 flex items-center gap-2 text-[11px] text-muted bg-card border border-border rounded-xl px-4 py-2.5"
                    >
                        <Clock size={12} className="text-secondary shrink-0" />
                        <span>Switch between <strong className="text-foreground/80">7 / 30 / 90-day</strong> timeframes at the top right of the view to track trends over time.</span>
                    </motion.div>
                </div>

                {/* Right — Dashboard mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15, duration: 0.5 }}
                    className="bg-card border border-border rounded-2xl overflow-hidden shadow-[0_0_60px_-20px_rgba(223,61,227,0.3)]"
                >
                    {/* Browser chrome */}
                    <div className="bg-card border-b border-border px-4 py-2.5 flex items-center gap-3">
                        <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-destructive/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-success/60" />
                        </div>
                        <div className="flex-1 bg-[#0E0E0E] border border-border/50 rounded px-3 py-0.5 text-[10px] text-muted font-mono">
                            ops.devisionmedia.co.za<span className="text-primary">?view=overview</span>
                        </div>
                    </div>

                    <div className="p-5 space-y-4">
                        {/* Header */}
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm font-bold">Overview</div>
                                <div className="text-[10px] text-muted">March 2026 · 30-day window</div>
                            </div>
                            <div className="flex gap-1">
                                {['7d', '30d', '90d'].map((t, i) => (
                                    <div key={t} className={`px-2.5 py-1 rounded-full text-[9px] font-bold ${i === 1 ? 'bg-primary text-background' : 'text-muted border border-border'}`}>{t}</div>
                                ))}
                            </div>
                        </div>

                        {/* KPIs */}
                        <div className="grid grid-cols-4 gap-2">
                            <KPICard label="Team Utilization" value="87%" sub="At risk threshold" color="text-yellow-400" delay={0.35} />
                            <KPICard label="Active Shoots" value="12" sub="This week" color="text-primary" delay={0.4} />
                            <KPICard label="Pending Edits" value="7" sub="Post + QA" color="text-secondary" delay={0.45} />
                            <KPICard label="Avg Turnaround" value="2.4d" sub="SLA: 3d" color="text-success" delay={0.5} />
                        </div>

                        {/* Team Performance Chart */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.55 }}
                            className="bg-card border border-border rounded-xl p-3"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <div className="text-[9px] text-muted font-bold uppercase tracking-wider">Team Utilization Trend</div>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-2 h-2 rounded-full bg-primary" />
                                    <span className="text-[8px] text-muted">Utilization %</span>
                                </div>
                            </div>
                            <MiniAreaChart />
                            <div className="flex justify-between mt-1">
                                {['Jan', 'Feb', 'Mar'].map(m => (
                                    <span key={m} className="text-[8px] text-muted/50">{m}</span>
                                ))}
                            </div>
                        </motion.div>

                        {/* Team row */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="bg-card border border-border rounded-xl p-3"
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <Users size={11} className="text-muted" />
                                <div className="text-[9px] text-muted font-bold uppercase tracking-wider">Team Status</div>
                            </div>
                            <div className="space-y-1.5">
                                {[
                                    { name: 'Altus', pct: 87, color: 'bg-yellow-500', status: 'At Risk' },
                                    { name: 'Jordan', pct: 62, color: 'bg-success', status: 'On Track' },
                                    { name: 'Lance', pct: 97, color: 'bg-destructive', status: 'Over Cap' },
                                ].map(m => (
                                    <div key={m.name} className="flex items-center gap-2">
                                        <div className="text-[8px] text-muted w-8 shrink-0">{m.name}</div>
                                        <div className="flex-1 bg-white/10 rounded-full h-1.5">
                                            <div className={`${m.color} rounded-full h-1.5`} style={{ width: `${m.pct}%` }} />
                                        </div>
                                        <div className={`text-[7px] font-bold w-14 text-right ${m.pct > 90 ? 'text-destructive' : m.pct > 80 ? 'text-yellow-400' : 'text-success'}`}>{m.status}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </SlideWrapper>
    );
}
