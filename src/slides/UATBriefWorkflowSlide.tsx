import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, Send, ArrowRight, Video, Edit3, User } from 'lucide-react';

const stages = [
    { key: 'pending', label: 'Pending', color: 'border-muted/30 text-muted', bg: 'bg-muted/10', action: 'Start Review →' },
    { key: 'in_review', label: 'In Review', color: 'border-secondary/50 text-secondary', bg: 'bg-secondary/10', action: 'Approve Brief →' },
    { key: 'approved', label: 'Approved', color: 'border-primary/50 text-primary', bg: 'bg-primary/10', action: 'Mark Distributed →' },
    { key: 'distributed', label: 'Distributed', color: 'border-success/50 text-success', bg: 'bg-success/10', action: '✓ Done' },
];

function VideoCard({ num, title, delay }: { num: number; title: string; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="bg-[#0A0A1A] border border-border rounded-xl p-3"
        >
            <div className="flex items-center gap-2 mb-2.5">
                <div className="w-5 h-5 rounded-lg bg-primary/20 border border-primary/40 text-primary text-[9px] font-black flex items-center justify-center">{num}</div>
                <span className="text-[10px] font-bold">{title}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-2.5">
                <div>
                    <div className="text-[8px] text-muted mb-1">Script</div>
                    <div className="bg-black/40 border border-border rounded-lg px-2 py-1.5 h-10 overflow-hidden">
                        <div className="text-[8px] text-muted/60 leading-snug">This month we're spotlighting our certified pre-owned range — quality vehicles at honest prices…</div>
                    </div>
                    <div className="flex gap-0.5 mt-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className={`h-0.5 flex-1 rounded-full ${i < 4 ? 'bg-primary' : 'bg-white/10'}`} />
                        ))}
                    </div>
                </div>
                <div>
                    <div className="text-[8px] text-muted mb-1">Caption</div>
                    <div className="bg-black/40 border border-border rounded-lg px-2 py-1.5 h-10 overflow-hidden">
                        <div className="text-[8px] text-muted/60 leading-snug">✨ Trust starts with transparency. Our CPO fleet is fully inspected and ready for you. 🚗</div>
                    </div>
                    <div className="flex gap-0.5 mt-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className={`h-0.5 flex-1 rounded-full ${i < 3 ? 'bg-secondary' : 'bg-white/10'}`} />
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-[8px] text-muted">
                    <Video size={8} className="text-primary" />
                    <span className="bg-primary/10 border border-primary/20 px-1.5 py-0.5 rounded-full text-primary">Altus</span>
                </div>
                <div className="flex items-center gap-1 text-[8px] text-muted">
                    <Edit3 size={8} className="text-secondary" />
                    <span className="bg-secondary/10 border border-secondary/20 px-1.5 py-0.5 rounded-full text-secondary">Jordan</span>
                    <span className="bg-secondary/10 border border-secondary/20 px-1.5 py-0.5 rounded-full text-secondary">Lance</span>
                </div>
            </div>
        </motion.div>
    );
}

export default function UATBriefWorkflowSlide() {
    return (
        <SlideWrapper>
            <div className="grid grid-cols-[1fr_1.8fr] gap-10 items-start h-full">
                {/* Left */}
                <div className="pt-2">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-primary text-xs font-bold tracking-widest uppercase bg-primary/10 border border-primary/30 px-4 py-1.5 rounded-full mb-5"
                    >
                        Initiate → Client Brief
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[44px] font-black leading-tight tracking-tight mb-5"
                    >
                        BRIEF<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">APPROVAL<br />WORKFLOW</span>
                    </motion.h2>

                    {/* Approval pipeline */}
                    <div className="mb-6">
                        <div className="text-[10px] text-muted font-bold uppercase tracking-wider mb-2.5">4-Stage Approval Track</div>
                        <div className="space-y-1.5">
                            {stages.map((s, i) => (
                                <motion.div
                                    key={s.key}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 + i * 0.07 }}
                                    className={`flex items-center justify-between border rounded-xl px-3.5 py-2 ${s.bg} border-${s.color.split(' ')[0]}`}
                                    style={{ borderColor: 'currentColor' }}
                                >
                                    <div className={`text-xs font-bold ${s.color.split(' ')[1]}`}>{s.label}</div>
                                    <div className="text-[9px] text-muted/60 flex items-center gap-1">
                                        {s.key !== 'distributed' && <ArrowRight size={9} />}
                                        {s.action}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* AI note */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex items-start gap-3 bg-primary/5 border border-primary/20 rounded-xl px-4 py-3"
                    >
                        <Sparkles size={14} className="text-primary mt-0.5 shrink-0" />
                        <div>
                            <div className="text-[11px] font-bold text-foreground/90 mb-0.5">AI generates per video</div>
                            <div className="text-[10px] text-muted leading-snug">60–90 sec script + Instagram caption using your Think Tank notes. Takes ~30 seconds. Edit any field directly — auto-saves every 400ms.</div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="mt-3 flex items-start gap-3 bg-card border border-border rounded-xl px-4 py-3"
                    >
                        <User size={14} className="text-secondary mt-0.5 shrink-0" />
                        <div>
                            <div className="text-[11px] font-bold text-foreground/90 mb-0.5">Crew assignment per video</div>
                            <div className="text-[10px] text-muted leading-snug">Assign a videographer + multiple editors per video. Saved alongside scripts — no separate form needed.</div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                        className="mt-3 flex items-start gap-3 bg-success/5 border border-success/20 rounded-xl px-4 py-3"
                    >
                        <Send size={14} className="text-success mt-0.5 shrink-0" />
                        <div>
                            <div className="text-[11px] font-bold text-foreground/90 mb-0.5">Distributed = GHL fires</div>
                            <div className="text-[10px] text-muted leading-snug">When you hit "Mark Distributed", a GoHighLevel webhook triggers your client notification workflow automatically.</div>
                        </div>
                    </motion.div>
                </div>

                {/* Right — ClientBriefCard mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15, duration: 0.5 }}
                    className="bg-card border border-border rounded-2xl overflow-hidden shadow-[0_0_60px_-20px_rgba(223,61,227,0.3)]"
                >
                    {/* Card header */}
                    <div className="px-4 py-3 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-2">
                                    <div className="text-sm font-bold">BMW Tygervalley</div>
                                    <div className="text-[8px] font-bold text-yellow-400 bg-yellow-400/10 border border-yellow-400/30 px-1.5 py-0.5 rounded-full">Premium</div>
                                </div>
                                <div className="text-[9px] text-muted mt-0.5">March 2026 · 5 videos · Altus, Jordan</div>
                            </div>
                            <div className="text-[9px] font-bold text-secondary bg-secondary/15 border border-secondary/40 px-3 py-1 rounded-full">In Review</div>
                        </div>

                        {/* Think tank notes */}
                        <div className="mt-3 bg-black/30 border border-border rounded-xl px-3 py-2">
                            <div className="text-[8px] text-muted font-bold uppercase tracking-wider mb-1">Think Tank Notes</div>
                            <div className="text-[9px] text-muted/70 leading-snug">Client wants to highlight certified pre-owned inventory this month. Big push on trust and affordability. No aggressive sales tone — community-first.</div>
                        </div>

                        {/* Generate button row */}
                        <div className="flex items-center gap-2 mt-3">
                            <button className="flex items-center gap-1.5 bg-primary text-background text-[9px] font-bold px-3 py-1.5 rounded-lg">
                                <Sparkles size={9} />
                                Regenerate Scripts
                            </button>
                            <div className="flex items-center gap-1 text-[8px] text-success">
                                <CheckCircle2 size={9} />
                                AI Generated ✓
                            </div>
                        </div>
                    </div>

                    {/* Video cards */}
                    <div className="p-4 space-y-3">
                        <VideoCard num={1} title="Certified Pre-Owned Spotlight" delay={0.35} />
                        <VideoCard num={2} title="Behind the Service Bay" delay={0.45} />
                    </div>
                </motion.div>
            </div>
        </SlideWrapper>
    );
}
