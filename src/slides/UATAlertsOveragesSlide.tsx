import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { Bell, TrendingUp, AlertOctagon, AlertTriangle, Info, CheckCircle2, DollarSign } from 'lucide-react';

const alerts = [
    {
        severity: 'CRITICAL',
        icon: AlertOctagon,
        color: 'text-destructive',
        borderColor: 'border-destructive/40',
        bgColor: 'bg-destructive/5',
        dotColor: 'bg-destructive',
        label: 'Overdue Shoot',
        desc: 'Toyota Helderberg shoot was scheduled yesterday but status is still "Scheduled".',
        related: 'Devon Jacobs',
        action: 'Contact crew or update status',
    },
    {
        severity: 'WARNING',
        icon: AlertTriangle,
        color: 'text-yellow-400',
        borderColor: 'border-yellow-400/30',
        bgColor: 'bg-yellow-400/5',
        dotColor: 'bg-yellow-400',
        label: 'Overdue Edit',
        desc: 'Audi A4 Promo is overdue by 2 days (Due: 12 Mar). In Post-Production.',
        related: 'Lance Williams',
        action: 'Reassign or extend in Pipeline view',
    },
    {
        severity: 'INFO',
        icon: Info,
        color: 'text-blue-400',
        borderColor: 'border-blue-400/30',
        bgColor: 'bg-blue-400/5',
        dotColor: 'bg-blue-400',
        label: 'Vehicle Mismatch',
        desc: 'BMW shoot: client said 10 vehicles, photographer shot 7 (30% mismatch).',
        related: 'Altus van der Berg',
        action: 'Review and invoice if applicable',
    },
];

const overages = [
    { client: 'BMW Tygervalley', tier: 'Premium', videos: '6/5', photos: '—', videoOver: true, cost: 'R3,750', statusColor: 'text-destructive', barW: 120 },
    { client: 'Audi V&A', tier: 'Growth', videos: '4/5', photos: '—', videoOver: false, cost: '—', statusColor: 'text-yellow-400', barW: 85 },
    { client: 'Mercedes Stel.', tier: 'Standard', videos: '2/3', photos: '—', videoOver: false, cost: '—', statusColor: 'text-success', barW: 65 },
];

export default function UATAlertsOveragesSlide() {
    return (
        <SlideWrapper>
            <div className="grid grid-cols-2 gap-8 items-start h-full">
                {/* Left — Alerts */}
                <div className="pt-2">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-destructive text-xs font-bold tracking-widest uppercase bg-destructive/10 border border-destructive/30 px-4 py-1.5 rounded-full mb-2"
                    >
                        View 5 — Alerts
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[34px] font-black leading-tight tracking-tight mb-2"
                    >
                        ACT ON<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-destructive to-yellow-400">WHAT<br />MATTERS</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.18 }}
                        className="text-[12px] text-muted leading-relaxed mb-2"
                    >
                        Alerts are sorted by severity. Resolve Critical items the same day. Warnings by end of week. Info items are FYI.
                    </motion.p>

                    {/* Alert summary strip */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.25 }}
                        className="flex gap-2 mb-2"
                    >
                        {[
                            { label: 'Critical', count: 2, color: 'text-destructive', bg: 'bg-destructive/10 border-destructive/30' },
                            { label: 'Warnings', count: 3, color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/30' },
                            { label: 'Info', count: 1, color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/30' },
                        ].map(s => (
                            <div key={s.label} className={`flex-1 border rounded-xl px-3 py-2 ${s.bg} text-center`}>
                                <div className={`text-base font-black ${s.color}`}>{s.count}</div>
                                <div className="text-[8px] text-muted">{s.label}</div>
                            </div>
                        ))}
                    </motion.div>

                    {/* Alert cards */}
                    <div className="space-y-1.5">
                        {alerts.map((alert, i) => (
                            <motion.div
                                key={alert.label}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.09 }}
                                className={`border rounded-xl px-3 py-2 ${alert.bgColor} ${alert.borderColor}`}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex items-start gap-2">
                                        <alert.icon size={12} className={`${alert.color} mt-0.5 shrink-0`} />
                                        <div>
                                            <div className="flex items-center gap-2 mb-0.5">
                                                <div className={`text-[9px] font-bold ${alert.color}`}>{alert.severity}</div>
                                                <div className="text-[10px] font-semibold">{alert.label}</div>
                                            </div>
                                            <div className="text-[10px] text-muted leading-snug mb-1">{alert.desc}</div>
                                            <div className="text-[9px] text-muted/60">Related to: <span className="text-foreground/60">{alert.related}</span></div>
                                            <div className={`text-[9px] font-semibold ${alert.color} mt-0.5`}>→ {alert.action}</div>
                                        </div>
                                    </div>
                                    <button className="shrink-0 flex items-center gap-1 border border-success/30 text-success bg-success/10 text-[8px] font-bold px-2 py-0.5 rounded-full hover:bg-success/20 transition-colors">
                                        <CheckCircle2 size={8} />
                                        Resolve
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right — Overages */}
                <div className="pt-2">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 }}
                        className="inline-block text-pink-400 text-xs font-bold tracking-widest uppercase bg-pink-400/10 border border-pink-400/30 px-4 py-1.5 rounded-full mb-2"
                    >
                        View 6 — Overages
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="text-[34px] font-black leading-tight tracking-tight mb-2"
                    >
                        NEVER LEAVE<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-primary">MONEY ON<br />THE TABLE</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.22 }}
                        className="text-[12px] text-muted leading-relaxed mb-2"
                    >
                        When a client receives more content than their package allows, the system calculates the overage cost and flags it. You invoice — the system tracks it.
                    </motion.p>

                    {/* Revenue at risk */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex gap-2 mb-2"
                    >
                        {[
                            { label: 'Revenue at Risk', val: 'R3,750', color: 'text-destructive', bg: 'bg-destructive/10 border-destructive/40', icon: DollarSign },
                            { label: 'Clients Over', val: '1 / 19', color: 'text-pink-400', bg: 'bg-pink-400/10 border-pink-400/30', icon: Bell },
                            { label: 'Near Limit', val: '3 / 19', color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/30', icon: TrendingUp },
                        ].map(s => (
                            <motion.div
                                key={s.label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.35 }}
                                className={`flex-1 border rounded-xl px-3 py-2.5 ${s.bg} text-center`}
                            >
                                <div className={`text-base font-black ${s.color}`}>{s.val}</div>
                                <div className="text-[8px] text-muted">{s.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Overage table */}
                    <div className="bg-card border border-border rounded-2xl overflow-hidden">
                        <div className="grid grid-cols-[2fr_1.5fr_1fr] px-3.5 py-2 border-b border-border">
                            {['Client', 'Video Quota', 'Overage'].map(h => (
                                <div key={h} className="text-[8px] text-muted/60 font-bold uppercase tracking-wider">{h}</div>
                            ))}
                        </div>
                        <div className="divide-y divide-border">
                            {overages.map((ov, i) => (
                                <motion.div
                                    key={ov.client}
                                    initial={{ opacity: 0, x: 5 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + i * 0.07 }}
                                    className="grid grid-cols-[2fr_1.5fr_1fr] px-3.5 py-3 items-center"
                                >
                                    <div>
                                        <div className="text-[10px] font-bold">{ov.client}</div>
                                        <div className="text-[8px] text-muted">{ov.tier}</div>
                                    </div>
                                    <div>
                                        <div className="text-[9px] text-muted mb-1">{ov.videos}</div>
                                        <div className="flex items-center gap-1">
                                            <div className="flex-1 bg-white/10 rounded-full h-1.5 overflow-hidden" style={{ maxWidth: '80px' }}>
                                                <div
                                                    className={`h-1.5 rounded-full ${ov.videoOver ? 'bg-destructive' : ov.barW > 80 ? 'bg-yellow-500' : 'bg-success'}`}
                                                    style={{ width: `${Math.min(ov.barW, 100)}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className={`text-[11px] font-black ${ov.videoOver ? 'text-destructive' : 'text-muted/40'}`}>{ov.cost}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.65 }}
                        className="mt-3 flex items-center gap-2 text-[10px] text-muted bg-card border border-border rounded-xl px-4 py-2.5"
                    >
                        <DollarSign size={11} className="text-pink-400 shrink-0" />
                        <span>Overage costs auto-calculate from your package pricing. Invoice the client directly — the system has already tracked what was delivered.</span>
                    </motion.div>
                </div>
            </div>
        </SlideWrapper>
    );
}
