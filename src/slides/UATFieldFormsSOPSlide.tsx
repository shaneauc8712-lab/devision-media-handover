import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { Smartphone, Mail, Camera, Video, AlertTriangle, CheckCircle2, Upload } from 'lucide-react';

function PhoneForm({ title, badge, badgeColor, fields, submitLabel, submitColor, delay }: {
    title: string;
    badge: string;
    badgeColor: string;
    fields: { label: string; value: string; warn?: boolean; isToggle?: boolean }[];
    submitLabel: string;
    submitColor: string;
    delay: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.45 }}
            className="bg-card border border-border rounded-2xl overflow-hidden"
        >
            {/* Phone header */}
            <div className={`px-4 py-3 border-b border-border ${badgeColor}`}>
                <div className="text-[9px] font-bold tracking-widest uppercase opacity-80 mb-0.5">{badge}</div>
                <div className="text-sm font-bold">{title}</div>
                <div className="text-[9px] text-muted/80 mt-0.5">BMW Tygervalley · 10 Mar 2026</div>
            </div>

            <div className="p-4 space-y-3">
                {fields.map((f) => (
                    <div key={f.label}>
                        <div className="text-[8px] font-semibold uppercase tracking-wider text-muted/70 mb-1">{f.label}</div>
                        {f.isToggle ? (
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-4 rounded-full bg-primary relative">
                                    <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow" />
                                </div>
                                <span className="text-[10px] text-muted">{f.value}</span>
                            </div>
                        ) : (
                            <div className={`bg-[#0a0a18] border rounded-lg px-3 py-1.5 text-[11px] font-mono ${f.warn ? 'border-yellow-500/40 text-yellow-400' : 'border-border text-foreground/80'}`}>
                                {f.value}
                            </div>
                        )}
                        {f.warn && (
                            <div className="flex items-center gap-1.5 mt-1.5 bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-2 py-1">
                                <AlertTriangle size={9} className="text-yellow-400 shrink-0" />
                                <span className="text-[9px] text-yellow-400">Vehicle mismatch — notes required below</span>
                            </div>
                        )}
                    </div>
                ))}

                <button className={`w-full ${submitColor} text-background text-[11px] py-2.5 rounded-xl font-bold mt-1`}>
                    {submitLabel}
                </button>
            </div>
        </motion.div>
    );
}

const checkInFields = [
    { label: 'Arrival Time', value: '08:45' },
    { label: 'Client Said → Vehicles Expected', value: '10 vehicles (from estimate form)', warn: false },
    { label: 'Vehicles Actually Ready', value: '8', warn: true },
    { label: 'Delay Notes (Required)', value: '2 vehicles still in service bay...' },
];

const checkOutFields = [
    { label: 'Departure Time', value: '13:30' },
    { label: 'Vehicles Shot Today', value: '8' },
    { label: 'Footage Uploaded to Drive', value: 'Yes — footage synced', isToggle: true },
    { label: 'End of Day Notes', value: 'Smooth shoot. Ready for post.' },
];

export default function UATFieldFormsSOPSlide() {
    return (
        <SlideWrapper>
            <div className="grid grid-cols-[1fr_1.8fr] gap-10 items-start h-full">
                {/* Left */}
                <div className="pt-2">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-blue-400 text-xs font-bold tracking-widest uppercase bg-blue-400/10 border border-blue-400/30 px-4 py-1.5 rounded-full mb-5"
                    >
                        Field Team SOP
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[44px] font-black leading-tight tracking-tight mb-5"
                    >
                        TWO FORMS.<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">5 SECONDS<br />EACH.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.18 }}
                        className="text-sm text-muted leading-relaxed mb-5"
                    >
                        The morning email includes a unique link for each crew member. No password. No login. Click → fill → submit. Devyn sees it instantly on the dashboard.
                    </motion.p>

                    <div className="space-y-2.5">
                        {[
                            { icon: Mail, color: 'text-primary', label: '10:00 SAST', detail: 'Morning email arrives with your shoot details + check-in link. Token expires at midnight.' },
                            { icon: Smartphone, color: 'text-secondary', label: 'On Arrival', detail: 'Open link → tap Check-In. Pre-filled with client estimate if available. Adjust vehicles, submit.' },
                            { icon: Camera, color: 'text-blue-400', label: 'Photographer note', detail: '"Client said X vehicles" badge appears if the client submitted their estimate form. You can still override.' },
                            { icon: Video, color: 'text-[#10B981]', label: 'Videographer note', detail: 'No estimate badge for video shoots. Fill vehicles expected, vehicles ready, and any delay notes.' },
                            { icon: Upload, color: 'text-yellow-400', label: 'After wrap', detail: "Open check-out link. Confirm vehicles shot + toggle \"Footage uploaded\" once you've synced to Drive." },
                            { icon: CheckCircle2, color: 'text-success', label: 'Done', detail: "Confirmation screen shows. Devyn's dashboard updates in real-time. Nothing else required." },
                        ].map((item, i) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.25 + i * 0.07 }}
                                className="flex items-start gap-2.5"
                            >
                                <div className="w-5 h-5 rounded-lg bg-card border border-border flex items-center justify-center shrink-0 mt-0.5">
                                    <item.icon size={10} className={item.color} />
                                </div>
                                <div>
                                    <div className="text-[10px] font-bold">{item.label}</div>
                                    <div className="text-[10px] text-muted leading-snug">{item.detail}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right — two forms side by side */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                    <PhoneForm
                        title="BMW Tygervalley"
                        badge="Step 1 — Check In"
                        badgeColor="bg-gradient-to-r from-primary/15 to-transparent"
                        fields={checkInFields}
                        submitLabel="Submit Check-In →"
                        submitColor="bg-primary"
                        delay={0.2}
                    />
                    <PhoneForm
                        title="BMW Tygervalley"
                        badge="Step 2 — Check Out"
                        badgeColor="bg-gradient-to-r from-secondary/15 to-transparent"
                        fields={checkOutFields}
                        submitLabel="Submit Check-Out →"
                        submitColor="bg-secondary"
                        delay={0.3}
                    />
                </div>
            </div>
        </SlideWrapper>
    );
}
