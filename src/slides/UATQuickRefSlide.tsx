import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { BarChart3, Calendar, Layers, Users, Bell, TrendingUp, Smartphone, Clock, CheckCircle2 } from 'lucide-react';

const quickRef = [
    {
        icon: BarChart3,
        color: 'text-primary',
        bg: 'bg-primary/10 border-primary/25',
        view: 'Overview',
        when: 'Every morning',
        what: 'Scan 4 KPI cards. Red = act now. Yellow = watch. Green = all clear.',
    },
    {
        icon: Calendar,
        color: 'text-secondary',
        bg: 'bg-secondary/10 border-secondary/25',
        view: 'Initiate',
        when: 'Monday + Tue/Wed',
        what: 'Click client card → think tank notes → generate scripts → approve → distribute.',
    },
    {
        icon: Layers,
        color: 'text-[#10B981]',
        bg: 'bg-[#10B981]/10 border-[#10B981]/25',
        view: 'Pipeline',
        when: 'Daily quick check',
        what: 'Drag stalled cards forward. Red due date = urgent. Bottleneck alert = redistribute edits.',
    },
    {
        icon: Users,
        color: 'text-yellow-400',
        bg: 'bg-yellow-400/10 border-yellow-400/25',
        view: 'Team',
        when: 'Weekly review',
        what: 'Check "Over Capacity" rows. Redistribute in Pipeline. Click member to filter all views.',
    },
    {
        icon: Bell,
        color: 'text-destructive',
        bg: 'bg-destructive/10 border-destructive/25',
        view: 'Alerts',
        when: 'Daily — after Overview',
        what: 'Resolve Critical same day. Warnings by week end. Info items are FYI only.',
    },
    {
        icon: TrendingUp,
        color: 'text-pink-400',
        bg: 'bg-pink-400/10 border-pink-400/25',
        view: 'Overages',
        when: 'End of month',
        what: 'Invoice clients with red "Overage" rows. ZAR amount is pre-calculated for you.',
    },
    {
        icon: Smartphone,
        color: 'text-blue-400',
        bg: 'bg-blue-400/10 border-blue-400/25',
        view: 'Field Forms',
        when: 'Crew — every shoot day',
        what: 'Open link from morning email → check-in on arrival → check-out after wrap. No login.',
    },
];

const keyboardShortcuts = [
    { key: '⌘K', desc: 'Open command palette — jump to any view or team member' },
    { key: '?client=', desc: 'URL filter — zoom entire dashboard to one client' },
    { key: '?member=', desc: 'URL filter — zoom entire dashboard to one team member' },
];

export default function UATQuickRefSlide() {
    return (
        <SlideWrapper>
            <div className="grid grid-cols-[1.5fr_1fr] gap-10 items-start h-full">
                {/* Left — quick ref grid */}
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-success text-xs font-bold tracking-widest uppercase bg-success/10 border border-success/30 px-4 py-1.5 rounded-full mb-5"
                    >
                        Quick Reference Card
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[48px] font-black leading-tight tracking-tight mb-5"
                    >
                        THE<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-success to-secondary">CHEAT<br />SHEET</span>
                    </motion.h2>

                    <div className="grid grid-cols-2 gap-2.5">
                        {quickRef.map((item, i) => (
                            <motion.div
                                key={item.view}
                                initial={{ opacity: 0, scale: 0.92 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.18 + i * 0.06 }}
                                className={`border rounded-xl px-3.5 py-3 ${item.bg}`}
                            >
                                <div className="flex items-center gap-2 mb-1.5">
                                    <item.icon size={12} className={item.color} />
                                    <div className={`text-[10px] font-bold ${item.color}`}>{item.view}</div>
                                </div>
                                <div className="flex items-center gap-1.5 mb-1.5">
                                    <Clock size={8} className="text-muted/50 shrink-0" />
                                    <div className="text-[8px] text-muted/70 font-semibold">{item.when}</div>
                                </div>
                                <div className="text-[9px] text-muted/80 leading-snug">{item.what}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right — keyboard shortcuts + golden rules */}
                <div className="pt-12">
                    {/* Keyboard shortcuts */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.55 }}
                        className="mb-6"
                    >
                        <div className="text-[10px] text-muted font-bold uppercase tracking-widest mb-3">Power User Shortcuts</div>
                        <div className="space-y-2">
                            {keyboardShortcuts.map((s) => (
                                <div key={s.key} className="flex items-center gap-3 bg-card border border-border rounded-xl px-3.5 py-2.5">
                                    <div className="bg-[#0a0a18] border border-secondary/30 text-secondary text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg shrink-0">{s.key}</div>
                                    <div className="text-[10px] text-muted">{s.desc}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Golden rules */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.65 }}
                        className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/25 rounded-2xl p-4"
                    >
                        <div className="text-[10px] text-primary font-bold uppercase tracking-widest mb-3">Three Golden Rules</div>
                        <div className="space-y-2.5">
                            {[
                                'If it\'s red in Alerts → action it today, not tomorrow.',
                                'If a crew member is "Over Capacity" → redistribute before they burn out.',
                                'If a client row is red in Overages → invoice before month close.',
                            ].map((rule, i) => (
                                <div key={i} className="flex items-start gap-2.5">
                                    <div className="w-4 h-4 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5">
                                        <CheckCircle2 size={8} className="text-primary" />
                                    </div>
                                    <div className="text-[11px] text-muted leading-snug">{rule}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Live status */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="mt-5 flex items-center gap-3 justify-center"
                    >
                        <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                        <span className="text-[11px] text-success font-bold">ops.devisionmedia.co.za — Live</span>
                    </motion.div>
                </div>
            </div>
        </SlideWrapper>
    );
}
