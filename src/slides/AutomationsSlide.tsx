import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import React from 'react';
import { Mail, Clock, ShieldCheck, Zap } from 'lucide-react';

export default function AutomationsSlide() {
    const routines = [
        { time: "00:00 AM", title: "Midnight Purge", desc: "Cron purges yesterday's field tokens. Generates fresh HMAC-SHA256 tokens for new shoots.", icon: <ShieldCheck className="text-secondary" /> },
        { time: "02:00 AM", title: "Drive Watch Renewal", desc: "24-hour Watch API expiration renewed. The pipeline tracker stays perpetually connected to Media storage.", icon: <Zap className="text-primary" /> },
        { time: "06:00 AM", title: "The Morning Email", desc: "N8N reads schedule. GHL dispatches individualized links (`?member={id}`) to staff with their daily ops scope.", icon: <Mail className="text-foreground" /> },
        { time: "All Day", title: "Live Sync", desc: "Real-time Google Calendar two-way sync. Add an event to Calendar, it's on the dashboard in seconds.", icon: <Clock className="text-[#10B981]" /> },
    ];

    return (
        <SlideWrapper className="items-center justify-center">
            <motion.h2
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-[50px] md:text-[80px] font-black leading-none text-center bg-clip-text text-transparent bg-gradient-to-r from-secondary to-[#DF3DE3] drop-shadow-2xl mb-16 uppercase tracking-tight"
            >
                AUTOMATIONS
            </motion.h2>

            <div className="w-full max-w-4xl space-y-4">
                {routines.map((routine, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + (i * 0.15), type: "spring", stiffness: 100 }}
                        className="flex items-center bg-[#0E0E0E]/90 border border-[#152A53] p-4 md:p-6 rounded-2xl hover:border-primary/50 transition-colors shadow-lg"
                    >
                        <div className="w-16 h-16 shrink-0 bg-secondary/10 rounded-full flex items-center justify-center mr-6 shadow-inner ring-1 ring-secondary/20">
                            {React.cloneElement(routine.icon as React.ReactElement<{ size?: number }>, { size: 36 })}
                        </div>

                        <div className="flex-1">
                            <div className="flex items-end gap-4 mb-2">
                                <h3 className="text-xl font-bold text-foreground font-mono">{routine.title}</h3>
                                <span className="text-xs font-black tracking-widest uppercase text-muted py-1 px-3 bg-white/5 rounded-full ring-1 ring-white/10">
                                    {routine.time}
                                </span>
                            </div>
                            <p className="text-sm text-muted leading-relaxed max-w-2xl">{routine.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SlideWrapper>
    );
}
