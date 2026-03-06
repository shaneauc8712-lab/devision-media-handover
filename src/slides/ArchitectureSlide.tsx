import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { Database, Laptop, Smartphone } from 'lucide-react';

export default function ArchitectureSlide() {
    return (
        <SlideWrapper className="justify-center items-center">
            <h2 className="text-[60px] font-black leading-none mb-12 text-center tracking-tight">
                THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">BLUEPRINT</span>
            </h2>

            <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-5xl">

                {/* Smart Production */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col items-center bg-card p-8 rounded-2xl border border-secondary/20 shadow-[0_0_40px_-10px_var(--color-secondary)] w-full md:w-64 text-center shrink-0"
                >
                    <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mb-5">
                        <Smartphone size={40} className="text-secondary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Smart Production</h3>
                    <p className="text-muted text-sm leading-relaxed">
                        Mobile check-in / check-out for field crew. Write-only gateway.
                    </p>
                </motion.div>

                {/* Connector: Write → */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.35 }}
                    className="hidden md:flex flex-col items-center px-5 shrink-0 gap-1.5"
                >
                    <span className="text-[9px] font-black uppercase tracking-widest text-[#10B981]">Write only</span>
                    <div className="flex items-center text-muted/40">
                        <div className="w-12 h-px bg-current" />
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" className="text-muted/40">
                            <path d="M0 4h6M3 1l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                </motion.div>

                {/* Supabase */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col items-center justify-center shrink-0 px-6"
                >
                    <div className="relative flex flex-col items-center">
                        <div className="absolute -z-10 w-36 h-36 bg-primary/20 blur-[50px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                        <Database size={56} className="text-primary mb-3" />
                        <h3 className="text-base font-black uppercase tracking-widest text-primary drop-shadow-[0_0_10px_var(--color-primary)]">Supabase</h3>
                        <p className="text-[10px] text-muted mt-1 font-mono uppercase tracking-wider">Single source of truth</p>
                    </div>
                </motion.div>

                {/* Connector: → Read / Write */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.55 }}
                    className="hidden md:flex flex-col items-center px-5 shrink-0 gap-1.5"
                >
                    <span className="text-[9px] font-black uppercase tracking-widest text-secondary">Read / Write</span>
                    <div className="flex items-center text-muted/40">
                        <div className="w-12 h-px bg-current" />
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" className="text-muted/40">
                            <path d="M0 4h6M3 1l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                </motion.div>

                {/* HQ Dashboard */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col items-center bg-card p-8 rounded-2xl border border-primary/20 shadow-[0_0_40px_-10px_var(--color-primary)] w-full md:w-64 text-center shrink-0"
                >
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                        <Laptop size={40} className="text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">HQ Dashboard</h3>
                    <p className="text-muted text-sm leading-relaxed">
                        Devyn's command centre — KPIs, pipeline, team workload, alerts, and schedule.
                    </p>
                </motion.div>

            </div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-10 text-xs text-muted/50 font-mono uppercase tracking-widest text-center"
            >
                Two apps. One database. Zero overlap.
            </motion.p>
        </SlideWrapper>
    );
}
