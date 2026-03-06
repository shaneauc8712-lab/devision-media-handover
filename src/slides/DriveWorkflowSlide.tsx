import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { Upload, Webhook, Search, Link2, Database, LayoutDashboard, ArrowRight, ArrowDown } from 'lucide-react';

const steps = [
    {
        icon: <Upload size={28} />,
        color: 'text-[#60A5FA]',
        ring: 'ring-[#60A5FA]/30',
        bg: 'bg-[#60A5FA]/10',
        label: 'Content Uploaded',
        detail: 'Editor drops final file into a "To Post" or "Posted" folder in Google Drive.',
        tag: null,
    },
    {
        icon: <Webhook size={28} />,
        color: 'text-secondary',
        ring: 'ring-secondary/30',
        bg: 'bg-secondary/10',
        label: 'Drive Fires Webhook',
        detail: '/api/webhooks/drive receives a minimal ping from Google — no file data, just a signal.',
        tag: 'X-Goog-Resource-State: add',
    },
    {
        icon: <Search size={28} />,
        color: 'text-[#10B981]',
        ring: 'ring-[#10B981]/30',
        bg: 'bg-[#10B981]/10',
        label: 'Fetch File Details',
        detail: 'Server calls changes.list → gets filename, parent folder ID, and modifiedTime.',
        tag: 'changes.list',
    },
    {
        icon: <Link2 size={28} />,
        color: 'text-[#F59E0B]',
        ring: 'ring-[#F59E0B]/30',
        bg: 'bg-[#F59E0B]/10',
        label: 'Match to Content Item',
        detail: 'Folder name ("To Post" / "Posted") → extracts client → finds matching content_items row.',
        tag: 'folder → client → row',
    },
    {
        icon: <Database size={28} />,
        color: 'text-primary',
        ring: 'ring-primary/30',
        bg: 'bg-primary/10',
        label: 'Supabase Updated',
        detail: 'Writes drive_file_id, drive_file_url, pipeline_stage = "posted", and completed_date.',
        tag: 'drive_file_id populated',
    },
    {
        icon: <LayoutDashboard size={28} />,
        color: 'text-[#A78BFA]',
        ring: 'ring-[#A78BFA]/30',
        bg: 'bg-[#A78BFA]/10',
        label: 'Dashboard Refreshes',
        detail: 'Kanban card moves to Posted column. KPI counters update. Turnaround SLA check fires.',
        tag: null,
    },
];

export default function DriveWorkflowSlide() {
    const topRow = steps.slice(0, 3);
    const bottomRow = steps.slice(3);

    return (
        <SlideWrapper className="items-center justify-center">
            {/* Title */}
            <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-10"
            >
                <h2 className="text-[40px] md:text-[58px] font-black uppercase leading-none tracking-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] via-primary to-[#A78BFA]">
                        Drive → Dashboard
                    </span>
                </h2>
                <p className="text-muted text-base mt-3 max-w-xl mx-auto">
                    What happens the moment an editor uploads final content to Google Drive
                </p>
            </motion.div>

            {/* Flow Grid */}
            <div className="w-full max-w-5xl space-y-3">
                {/* Top Row */}
                <div className="flex items-stretch gap-2">
                    {topRow.map((step, i) => (
                        <div key={i} className="flex items-center gap-2 flex-1">
                            <StepCard step={step} index={i} />
                            {i < topRow.length - 1 && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.6 + i * 0.15 }}
                                    className="shrink-0 text-muted/40"
                                >
                                    <ArrowRight size={20} />
                                </motion.div>
                            )}
                        </div>
                    ))}
                    {/* Wrap arrow from end of row 1 to start of row 2 */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        className="shrink-0 flex items-end pb-4 pl-1 text-muted/40"
                    >
                        <ArrowDown size={20} />
                    </motion.div>
                </div>

                {/* Bottom Row — reversed so flow reads right-to-left visually from the corner */}
                <div className="flex items-stretch gap-2 flex-row-reverse">
                    {bottomRow.map((step, i) => (
                        <div key={i} className="flex items-center gap-2 flex-1 flex-row-reverse">
                            <StepCard step={step} index={3 + i} />
                            {i < bottomRow.length - 1 && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1.05 + i * 0.15 }}
                                    className="shrink-0 text-muted/40"
                                >
                                    <ArrowRight size={20} className="rotate-180" />
                                </motion.div>
                            )}
                        </div>
                    ))}
                    <div className="shrink-0 w-[28px]" /> {/* spacer to align with top row arrow */}
                </div>
            </div>

            {/* Bottom callout */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="mt-8 flex items-center gap-3 px-5 py-3 rounded-xl border border-primary/30 bg-primary/5 max-w-2xl"
            >
                <span className="font-mono text-xs text-primary font-bold bg-primary/15 px-2 py-1 rounded">drive_file_id</span>
                <p className="text-sm text-muted leading-snug">
                    The key variable on every content item. When it's populated, the file exists on Drive and the pipeline stage auto-advances to <span className="text-foreground font-semibold">posted</span>.
                </p>
            </motion.div>
        </SlideWrapper>
    );
}

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.12, type: 'spring', stiffness: 120 }}
            className="flex-1 bg-[#0E0E0E]/90 border border-[#152A53] rounded-xl p-4 flex flex-col gap-3 hover:border-white/10 transition-colors"
        >
            <div className="flex items-center gap-3">
                <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ring-1 ${step.bg} ${step.ring} ${step.color}`}>
                    {step.icon}
                </div>
                <span className="text-xs font-black font-mono text-muted/50 tracking-widest">
                    {String(index + 1).padStart(2, '0')}
                </span>
            </div>
            <div>
                <h3 className={`text-sm font-bold mb-1 ${step.color}`}>{step.label}</h3>
                <p className="text-xs text-muted leading-relaxed">{step.detail}</p>
            </div>
            {step.tag && (
                <span className="self-start font-mono text-[10px] bg-white/5 text-muted/70 px-2 py-0.5 rounded ring-1 ring-white/10">
                    {step.tag}
                </span>
            )}
        </motion.div>
    );
}
