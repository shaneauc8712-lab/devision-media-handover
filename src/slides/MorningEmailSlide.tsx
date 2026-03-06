import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { MapPin, Clock, ExternalLink, Video } from 'lucide-react';

export default function MorningEmailSlide() {
    return (
        <SlideWrapper>
            <div className="grid grid-cols-2 gap-16 items-center h-full">
                {/* Left — explanation */}
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0 }}
                        className="inline-block text-primary text-xs font-bold tracking-widest uppercase bg-primary/10 border border-primary/30 px-4 py-1.5 rounded-full mb-6"
                    >
                        Step 1 — Every Morning at 6:00 AM SAST
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[52px] font-black leading-tight tracking-tight mb-6"
                    >
                        THE<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">MORNING<br />BRIEFING</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-muted leading-relaxed mb-8"
                    >
                        Every crew member receives a personalized email before they leave the house. It contains their exact shoot details and one-click check-in / check-out links — no passwords, no friction.
                    </motion.p>

                    <div className="space-y-3">
                        {[
                            { text: 'Personalized per crew member', color: 'bg-primary' },
                            { text: 'Token expires at midnight — 24-hour window', color: 'bg-secondary' },
                            { text: 'Direct deep-link to their specific shoot', color: 'bg-success' },
                            { text: 'Pre-filtered dashboard link so they only see their data', color: 'bg-destructive' },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.08 }}
                                className="flex items-center gap-3"
                            >
                                <div className={`w-1.5 h-1.5 rounded-full ${item.color} shrink-0`} />
                                <span className="text-sm text-muted">{item.text}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right — email mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15, duration: 0.5 }}
                >
                    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-[0_0_80px_-20px_rgba(223,61,227,0.35)]">
                        {/* Browser chrome */}
                        <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-destructive/70" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                                <div className="w-3 h-3 rounded-full bg-success/70" />
                            </div>
                            <div className="flex-1 bg-[#0E0E0E] rounded px-3 py-1 text-xs text-muted border border-border/50 flex items-center gap-1.5 min-w-0">
                                <Video size={10} className="shrink-0" />
                                <span className="truncate">DeVision Media – Your Schedule for Thursday, 05 Mar 2026</span>
                            </div>
                        </div>

                        {/* Email body */}
                        <div className="p-5">
                            {/* Email meta */}
                            <div className="text-[11px] text-muted space-y-0.5 mb-4 pb-4 border-b border-border">
                                <div><span className="text-foreground/40">From: </span>ops@devisionmedia.co.za</div>
                                <div><span className="text-foreground/40">To: </span>altus@crew.devisionmedia.co.za</div>
                            </div>

                            {/* Brand header */}
                            <div className="text-center mb-5">
                                <div className="text-base font-black">
                                    <span className="text-foreground">DeVision</span>
                                    <span className="text-primary"> Media</span>
                                </div>
                                <div className="text-[10px] text-muted tracking-widest uppercase">Daily Field Dispatch</div>
                            </div>

                            {/* Greeting */}
                            <p className="text-sm font-semibold mb-1">Good morning, Altus.</p>
                            <p className="text-xs text-muted mb-4">Here's your shoot schedule for today.</p>

                            {/* Shoot 1 */}
                            <div className="bg-card border border-primary/30 rounded-xl p-4 mb-3">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <div className="text-[10px] font-bold text-primary uppercase tracking-wider flex items-center gap-1"><Video size={9} /> Videographer</div>
                                        <div className="text-sm font-bold mt-0.5">BMW Tygervalley</div>
                                    </div>
                                    <div className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full">Shoot #1</div>
                                </div>
                                <div className="space-y-1 mb-3">
                                    <div className="flex items-center gap-1.5 text-[11px] text-muted">
                                        <MapPin size={10} className="text-secondary" /> Tygervalley, Cape Town
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[11px] text-muted">
                                        <Clock size={10} className="text-secondary" /> 06:42 AM · 8 vehicles · Daily Quota: 10
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="bg-primary text-background text-center text-[11px] py-2 rounded-lg font-bold cursor-pointer hover:opacity-90 transition-opacity">
                                        CHECK IN
                                    </div>
                                    <div className="border border-secondary/50 text-secondary text-center text-[11px] py-2 rounded-lg font-bold cursor-pointer hover:bg-secondary/10 transition-colors">
                                        CHECK OUT
                                    </div>
                                </div>
                            </div>

                            {/* Shoot 2 */}
                            <div className="bg-card border border-secondary/20 rounded-xl p-3 mb-3">
                                <div className="text-[10px] font-bold text-secondary uppercase tracking-wider mb-1 flex items-center gap-1"><Video size={9} /> Videographer</div>
                                <div className="text-sm font-bold">Mercedes Stellenbosch</div>
                                <div className="flex items-center gap-1.5 text-[11px] text-muted mt-1 mb-2">
                                    <Clock size={10} className="text-secondary" /> 1:30 PM · Stellenbosch
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="border border-primary/30 text-primary/70 text-center text-[11px] py-1.5 rounded-lg font-bold">CHECK IN</div>
                                    <div className="border border-border text-muted text-center text-[11px] py-1.5 rounded-lg font-bold">CHECK OUT</div>
                                </div>
                            </div>

                            {/* Dashboard link */}
                            <div className="flex items-center gap-2 bg-border/20 border border-border rounded-lg px-3 py-2 mb-3">
                                <ExternalLink size={11} className="text-secondary shrink-0" />
                                <span className="text-[11px] text-secondary">View Your Filtered Dashboard →</span>
                            </div>

                            <div className="text-[10px] text-muted/50 text-center">
                                Token expires at midnight SAST. Do not share this link.
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </SlideWrapper>
    );
}
