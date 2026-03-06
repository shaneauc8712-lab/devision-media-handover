import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { HardDrive, Network, Webhook, Fingerprint } from 'lucide-react';

export default function DataEngineSlide() {
    const nodes = [
        {
            title: "Google Drive File Watch",
            icon: <HardDrive className="text-primary" size={32} />,
            detail: "Monitors folders via Watch API events. Updates 'completed_date' automatically when content drops. Renews every 24h."
        },
        {
            title: "Google Calendar API",
            icon: <Network className="text-secondary" size={32} />,
            detail: "Bidirectional sync with Devyn's Gmail. Dashboard is authoritative for assignments."
        },
        {
            title: "GoHighLevel Dispatcher",
            icon: <Webhook className="text-[#10B981]" size={32} />,
            detail: "All outbound emails (forms, checks, reminders) route through verified HMAC-SHA256 signed webhooks."
        },
        {
            title: "Cron Daily Hash Maps",
            icon: <Fingerprint className="text-[#EF4444]" size={32} />,
            detail: "Generates new hashed daily tokens for the team. Expires seamlessly. Guaranteed headless automation."
        }
    ];

    return (
        <SlideWrapper className="items-center justify-center text-center">
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[40px] md:text-[60px] font-black uppercase text-foreground mb-4 font-mono tracking-tighter"
            >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-primary to-secondary">
                    Data Engine
                </span>
            </motion.h2>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-muted max-w-2xl mb-16"
            >
                ClickUp was slow. LLMs hallucinated. This engine runs purely on deterministic Next.js API Routes.
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
                {nodes.map((node, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + (i * 0.1) }}
                        className="flex items-start text-left bg-card p-6 border border-border rounded-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] gap-6"
                    >
                        <div className="p-4 bg-muted/20 rounded-full shrink-0 flex items-center justify-center">
                            {node.icon}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2 text-foreground uppercase tracking-widest text-sm">{node.title}</h3>
                            <p className="text-muted leading-relaxed text-sm">
                                {node.detail}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SlideWrapper>
    );
}
