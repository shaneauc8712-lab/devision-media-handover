import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { BookOpen, Layers, Users, Bell, Calendar, TrendingUp, BarChart3, Smartphone } from 'lucide-react';

const modules = [
    { icon: BarChart3, label: 'Overview', color: 'text-primary' },
    { icon: Calendar, label: 'Initiate', color: 'text-secondary' },
    { icon: Layers, label: 'Pipeline', color: 'text-[#10B981]' },
    { icon: Users, label: 'Team', color: 'text-yellow-400' },
    { icon: Bell, label: 'Alerts', color: 'text-destructive' },
    { icon: TrendingUp, label: 'Overages', color: 'text-pink-400' },
    { icon: Smartphone, label: 'Field Forms', color: 'text-blue-400' },
    { icon: BookOpen, label: 'Weekly SOP', color: 'text-orange-400' },
];

export default function UATTitleSlide() {
    return (
        <SlideWrapper className="items-center text-center">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block text-secondary text-xs font-bold tracking-widest uppercase bg-secondary/10 border border-secondary/30 px-4 py-1.5 rounded-full mb-8"
            >
                Team Playbook — Operations SOP
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="text-[72px] md:text-[90px] font-black leading-[0.9] tracking-tighter mb-6 bg-gradient-to-br from-foreground to-muted bg-clip-text text-transparent"
            >
                HOW WE<br />
                <span className="text-primary bg-none" style={{ WebkitTextFillColor: 'unset' }}>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">RUN IT.</span>
                </span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-muted max-w-2xl mb-12"
            >
                Every view. Every form. Every workflow — documented so the whole team operates from the same playbook.
            </motion.p>

            {/* Module grid */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="flex flex-wrap justify-center gap-3 max-w-3xl"
            >
                {modules.map((m, i) => (
                    <motion.div
                        key={m.label}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + i * 0.06 }}
                        className="flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-full"
                    >
                        <m.icon size={13} className={m.color} />
                        <span className="text-xs font-semibold text-muted">{m.label}</span>
                    </motion.div>
                ))}
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="mt-10 text-foreground border border-primary/50 bg-primary/10 px-8 py-3 rounded-full uppercase tracking-widest text-sm font-bold shadow-[0_0_30px_-5px_var(--color-primary)]"
            >
                DeVision Media · ops.devisionmedia.co.za
            </motion.div>
        </SlideWrapper>
    );
}
