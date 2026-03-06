import SlideWrapper from '../components/SlideWrapper';
import React from 'react';
import { motion } from 'framer-motion';
import { Share2, Server, Cloud, CheckCircle2 } from 'lucide-react';

export default function ClientHandoffSlide() {
    const steps = [
        { title: "Supabase Transfer", icon: <Server className="text-[#10B981]" />, detail: "Full organization ownership transferred. Database, API keys, and Auth live with Devyn." },
        { title: "Vercel Migration", icon: <Share2 className="text-[#DF3DE3]" />, detail: "Both App 1 (HQ) and App 2 (Field) imported into Devyn's independent Vercel team." },
        { title: "Google Cloud Project", icon: <Cloud className="text-foreground" />, detail: "Service accounts and OAuth scopes strictly bound to DeVision production resources." },
        { title: "Independence", icon: <CheckCircle2 className="text-secondary" />, detail: "No pass-through billing. No vendor lock-in. System runs cleanly without developer retainers." }
    ];

    return (
        <SlideWrapper className="justify-center items-center">
            <h2 className="text-[55px] md:text-[75px] font-black uppercase tracking-tighter mb-2 text-center">
                CLIENT <span className="text-primary text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary">HANDOFF</span>
            </h2>
            <p className="text-lg text-muted text-center max-w-2xl mb-8">
                Total independence. Zero lock-in.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-5xl">
                {steps.map((step, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.8, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ delay: 0.1 * i, type: "spring" }}
                        className="flex flex-col items-center bg-[#0E0E0E] text-center p-6 rounded-3xl border border-[#152A53] hover:border-secondary/50 group transition-all duration-300 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)]"
                    >
                        <div className="mb-4 p-4 rounded-2xl bg-[#152A53]/30 group-hover:scale-110 transition-transform shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]">
                            {React.cloneElement(step.icon, { size: 36 })}
                        </div>
                        <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                        <p className="text-sm text-muted">{step.detail}</p>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-6 border border-[#10B981]/50 bg-[#10B981]/10 px-6 py-2 rounded-full flex items-center gap-3 text-sm font-bold text-[#10B981] shadow-[0_0_20px_-5px_#10B981]"
            >
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                System Live
            </motion.div>
        </SlideWrapper>
    );
}
