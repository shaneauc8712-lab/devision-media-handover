import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { Users, Video, Edit3, AlertTriangle } from 'lucide-react';

const teamMembers = [
    { name: 'Altus van der Berg', role: 'Videographer', shootPct: 80, editPct: 65, shootVal: '8/10', editVal: '6/8', status: 'At Risk', statusColor: 'text-yellow-400', borderColor: 'border-l-yellow-400', bgColor: 'bg-yellow-400/5' },
    { name: 'Jordan Pieterse', role: 'Videographer', shootPct: 60, editPct: 50, shootVal: '6/10', editVal: '4/8', status: 'On Track', statusColor: 'text-success', borderColor: 'border-l-success', bgColor: 'bg-success/5' },
    { name: 'Lance Williams', role: 'Editor', shootPct: 100, editPct: 97, shootVal: '—', editVal: '12/12', status: 'Over Capacity', statusColor: 'text-destructive', borderColor: 'border-l-destructive', bgColor: 'bg-destructive/5' },
    { name: 'Devon Jacobs', role: 'Photographer', shootPct: 55, editPct: 0, shootVal: '6/11', editVal: '—', status: 'On Track', statusColor: 'text-success', borderColor: 'border-l-success', bgColor: 'bg-success/5' },
];

const actionItems = [
    { icon: AlertTriangle, color: 'text-destructive', tip: 'Over Capacity: Reassign 2–3 edits away from Lance in Pipeline view — drag cards to another editor.' },
    { icon: Users, color: 'text-secondary', tip: 'Click any team member row to see their personal schedule, quota breakdown, and assigned pipeline items.' },
    { icon: Video, color: 'text-primary', tip: 'Videographers show dual quota bars — one for shoots, one for edits. Editors show a single edit quota bar.' },
];

export default function UATTeamSOPSlide() {
    return (
        <SlideWrapper>
            <div className="grid grid-cols-[1fr_1.8fr] gap-10 items-start h-full">
                {/* Left */}
                <div className="pt-2">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-yellow-400 text-xs font-bold tracking-widest uppercase bg-yellow-400/10 border border-yellow-400/30 px-4 py-1.5 rounded-full mb-3"
                    >
                        View 4 — Team
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[40px] font-black leading-tight tracking-tight mb-3"
                    >
                        WHO'S<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-primary">AT RISK<br />OF BURNING<br />OUT?</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-sm text-muted leading-relaxed mb-3"
                    >
                        The Team view is your capacity radar. Every crew member's quota usage, queue depth, and turnaround time is visible at a glance.
                    </motion.p>

                    <div className="space-y-2">
                        {actionItems.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.09 }}
                                className="flex items-start gap-3 bg-card border border-border rounded-xl px-3.5 py-2.5"
                            >
                                <item.icon size={13} className={`${item.color} mt-0.5 shrink-0`} />
                                <div className="text-[11px] text-muted leading-snug">{item.tip}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right — Team table mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15, duration: 0.5 }}
                    className="bg-card border border-border rounded-2xl overflow-hidden shadow-[0_0_60px_-20px_rgba(250,204,21,0.2)]"
                >
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Users size={13} className="text-yellow-400" />
                            <span className="text-xs font-bold">Team Workload — March 2026</span>
                        </div>
                        <div className="flex gap-2">
                            {[
                                { label: 'Utilization', val: '72%', color: 'text-yellow-400' },
                                { label: 'Fairness Δ', val: '18.2%', color: 'text-secondary' },
                            ].map(m => (
                                <div key={m.label} className="bg-[#0A0A1A] border border-border rounded-lg px-2.5 py-1 text-center">
                                    <div className="text-[7px] text-muted">{m.label}</div>
                                    <div className={`text-[10px] font-black ${m.color}`}>{m.val}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Column headers */}
                    <div className="grid grid-cols-[2fr_2fr_1fr_1fr_1fr] gap-0 px-4 py-2 border-b border-border">
                        {['Team Member', 'Monthly Quota', 'Quota %', 'Queue', 'Status'].map(h => (
                            <div key={h} className="text-[8px] text-muted/60 font-bold uppercase tracking-wider">{h}</div>
                        ))}
                    </div>

                    {/* Rows */}
                    <div className="divide-y divide-border">
                        {teamMembers.map((member, i) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, x: -5 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.09 }}
                                className={`grid grid-cols-[2fr_2fr_1fr_1fr_1fr] gap-0 px-4 py-2 items-center border-l-2 ${member.borderColor} ${member.bgColor} hover:brightness-110 transition-all cursor-pointer`}
                            >
                                {/* Name */}
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/40 text-[8px] font-black flex items-center justify-center text-primary">{member.name[0]}</div>
                                    <div>
                                        <div className="text-[10px] font-bold leading-none">{member.name}</div>
                                        <div className="text-[8px] text-muted mt-0.5">{member.role}</div>
                                    </div>
                                </div>

                                {/* Quota bars */}
                                <div className="space-y-1.5 pr-3">
                                    {member.shootVal !== '—' && (
                                        <div className="flex items-center gap-1.5">
                                            <Video size={8} className="text-primary shrink-0" />
                                            <div className="flex-1 bg-white/10 rounded-full h-1">
                                                <div className="bg-primary rounded-full h-1" style={{ width: `${member.shootPct}%` }} />
                                            </div>
                                            <div className="text-[7px] font-mono text-muted w-6 text-right">{member.shootVal}</div>
                                        </div>
                                    )}
                                    {member.editVal !== '—' && (
                                        <div className="flex items-center gap-1.5">
                                            <Edit3 size={8} className="text-secondary shrink-0" />
                                            <div className="flex-1 bg-white/10 rounded-full h-1">
                                                <div className={`rounded-full h-1 ${member.editPct > 90 ? 'bg-destructive' : member.editPct > 75 ? 'bg-yellow-500' : 'bg-secondary'}`} style={{ width: `${member.editPct}%` }} />
                                            </div>
                                            <div className="text-[7px] font-mono text-muted w-6 text-right">{member.editVal}</div>
                                        </div>
                                    )}
                                </div>

                                {/* Pct */}
                                <div className={`text-[11px] font-black ${member.statusColor}`}>{member.shootPct}%</div>

                                {/* Queue */}
                                <div className="text-[11px] font-bold text-foreground/80">{Math.round(member.shootPct / 10)}</div>

                                {/* Status */}
                                <div className={`text-[8px] font-bold px-2 py-0.5 rounded-full border ${member.statusColor} border-current bg-current/10`}>{member.status}</div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Client assignments panel */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.65 }}
                        className="px-4 py-3 border-t border-border bg-[#0A0A1A]"
                    >
                        <div className="text-[9px] text-muted font-bold uppercase tracking-wider mb-2">Top Client Assignments</div>
                        <div className="flex gap-3">
                            {['BMW', 'Audi', 'Mercedes', 'VW', 'Toyota'].map((client) => (
                                <div key={client} className="flex items-center gap-1.5">
                                    <div className="text-[9px] font-semibold text-foreground/70">{client}</div>
                                    <div className="flex -space-x-1">
                                        {Array.from({ length: Math.floor(Math.random() * 2) + 1 }).map((_, j) => (
                                            <div key={j} className="w-4 h-4 rounded-full bg-primary/30 border border-primary/50 text-[6px] font-bold flex items-center justify-center text-primary">
                                                {['A', 'J', 'L', 'D'][j % 4]}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </SlideWrapper>
    );
}
