import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { Brain, FileText, CheckCircle2, Send, BarChart3, Mail } from 'lucide-react';

const days = [
    {
        day: 'MON',
        label: 'Think Tank',
        color: 'border-primary/40 bg-primary/5',
        dotColor: 'bg-primary',
        icon: <Brain size={14} className="text-primary" />,
        actions: [
            'Open Initiate tab',
            'Click client card → enter think tank notes',
            'Generate AI scripts + review',
            'Advance status → In Review',
        ],
    },
    {
        day: 'TUE–WED',
        label: 'Brief Review',
        color: 'border-secondary/40 bg-secondary/5',
        dotColor: 'bg-secondary',
        icon: <FileText size={14} className="text-secondary" />,
        actions: [
            'Edit scripts + captions per video',
            'Assign videographer + editors',
            'Approve Brief → status = Approved',
            'GHL webhook fires → client notified',
        ],
    },
    {
        day: 'DAILY',
        label: 'Ops Check',
        color: 'border-[#10B981]/40 bg-[#10B981]/5',
        dotColor: 'bg-[#10B981]',
        icon: <BarChart3 size={14} className="text-[#10B981]" />,
        actions: [
            'Check Overview → scan KPI cards',
            'Check Alerts → resolve Critical items',
            'Check Pipeline → unblock stalled edits',
            'Check Overages → spot revenue risk',
        ],
    },
    {
        day: 'FRI',
        label: 'Distribute',
        color: 'border-yellow-400/40 bg-yellow-400/5',
        dotColor: 'bg-yellow-400',
        icon: <Send size={14} className="text-yellow-400" />,
        actions: [
            'Mark briefs → Distributed',
            'Verify Monday shoots are scheduled',
            'Monday brief estimates dispatched 48hr early',
            'Check Team view → adjust workloads',
        ],
    },
];

function DayCard({ day, label, color, dotColor, icon, actions, delay }: typeof days[0] & { delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className={`border rounded-2xl p-5 flex flex-col gap-3 ${color}`}
        >
            <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full ${dotColor}/20 border border-current flex items-center justify-center shrink-0`} style={{ borderColor: dotColor.replace('bg-', '') }}>
                    {icon}
                </div>
                <div>
                    <div className="text-[9px] font-bold tracking-widest uppercase text-muted/70">{day}</div>
                    <div className="text-sm font-bold leading-none">{label}</div>
                </div>
            </div>
            <ul className="space-y-1.5">
                {actions.map((a, i) => (
                    <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 size={10} className="text-muted/50 mt-0.5 shrink-0" />
                        <span className="text-[11px] text-muted leading-snug">{a}</span>
                    </li>
                ))}
            </ul>
        </motion.div>
    );
}

export default function UATWeeklyRhythmSlide() {
    return (
        <SlideWrapper>
            <div className="grid grid-cols-[1fr_2.2fr] gap-12 items-start h-full">
                {/* Left */}
                <div className="pt-2">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-primary text-xs font-bold tracking-widest uppercase bg-primary/10 border border-primary/30 px-4 py-1.5 rounded-full mb-6"
                    >
                        Devyn's SOP
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[52px] font-black leading-tight tracking-tight mb-6"
                    >
                        YOUR<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">WEEKLY<br />RHYTHM</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-sm text-muted leading-relaxed mb-8"
                    >
                        The system handles all the admin. Your job is to run four intentional touchpoints per week — and the dashboard tells you exactly what needs attention.
                    </motion.p>

                    {/* Automated reminders */}
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.35 }}
                        className="flex items-start gap-3 bg-card border border-border rounded-xl px-4 py-3"
                    >
                        <Mail size={14} className="text-primary mt-0.5 shrink-0" />
                        <div>
                            <div className="text-xs font-bold text-foreground mb-0.5">Morning Email at 6:00 SAST</div>
                            <div className="text-[11px] text-muted">Every crew member receives their daily schedule with one-click check-in links. No WhatsApp follow-ups needed.</div>
                        </div>
                    </motion.div>
                </div>

                {/* Right — day cards 2×2 */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                    {days.map((d, i) => (
                        <DayCard key={d.day} {...d} delay={0.15 + i * 0.1} />
                    ))}
                </div>
            </div>
        </SlideWrapper>
    );
}
