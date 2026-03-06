import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { AlertTriangle, Check, Video, Camera } from 'lucide-react';

type Role = 'videographer' | 'photographer';

function NumberStepper({ value }: { value: number }) {
    return (
        <div className="flex items-center gap-2 bg-black/40 border border-border rounded-lg px-3 py-1.5 w-full">
            <button className="w-5 h-5 flex items-center justify-center bg-border/60 rounded text-xs text-muted">−</button>
            <span className="flex-1 text-center text-sm font-mono font-bold">{value}</span>
            <button className="w-5 h-5 flex items-center justify-center bg-border/60 rounded text-xs text-muted">+</button>
        </div>
    );
}

function Toggle({ on }: { on: boolean }) {
    return (
        <div className={`w-10 h-5 rounded-full relative transition-colors ${on ? 'bg-primary' : 'bg-border'}`}>
            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow ${on ? 'translate-x-5' : 'translate-x-0.5'}`} />
        </div>
    );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="mb-3">
            <label className="block text-[10px] font-semibold tracking-wider uppercase text-muted/80 mb-1">{label}</label>
            {children}
        </div>
    );
}

export default function SmartProductionFormsSlide() {
    const [role, setRole] = useState<Role>('videographer');
    const isVid = role === 'videographer';

    return (
        <SlideWrapper>
            <div className="grid grid-cols-[1fr_2fr] gap-10 items-start h-full">
                {/* Left — intro */}
                <div className="pt-2">
                    <h2 className="text-[44px] font-black leading-tight tracking-tight mb-4">
                        SMART<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">PRODUCTION</span><br />
                        FORMS
                    </h2>
                    <p className="text-sm text-muted leading-relaxed mb-5">
                        Passwordless check-in and check-out portal for field crew. The form adapts per role — videographers see vehicle counts, photographers see unit targets.
                    </p>

                    {/* Role selector */}
                    <div className="mb-6">
                        <div className="text-[10px] text-muted/70 font-bold uppercase tracking-widest mb-2">Crew Role</div>
                        <div className="flex gap-2">
                            {(['videographer', 'photographer'] as Role[]).map(r => (
                                <button
                                    key={r}
                                    onClick={e => { e.stopPropagation(); setRole(r); }}
                                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${role === r
                                        ? 'bg-primary text-background shadow-[0_0_20px_rgba(223,61,227,0.4)]'
                                        : 'border border-border text-muted hover:border-primary/50'
                                        }`}
                                >
                                    <span className="flex items-center gap-1.5">
                                        {r === 'videographer' ? <Video size={11} /> : <Camera size={11} />}
                                        {r === 'videographer' ? 'Videographer' : 'Photographer'}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Feature bullets */}
                    <div className="space-y-2.5">
                        {[
                            'Opens pre-filled from token — shoot, client & quota loaded automatically',
                            `Guardrail: ${isVid ? '"Vehicles Shot < Expected"' : '"Units Shot < Target"'} forces mandatory notes`,
                            'Footage upload toggle enforces Drive sync accountability',
                            'Data writes to Supabase on submit — dashboard updates instantly',
                        ].map((txt, i) => (
                            <motion.div
                                key={txt}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + i * 0.07 }}
                                className="flex items-start gap-2"
                            >
                                <div className="w-4 h-4 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center mt-0.5 shrink-0">
                                    <Check size={8} className="text-primary" />
                                </div>
                                <span className="text-xs text-muted leading-snug">{txt}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right — forms */}
                <motion.div
                    key={role}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-2 gap-5"
                >
                    {/* CHECK IN */}
                    <div className="bg-card border border-border rounded-2xl overflow-hidden">
                        <div className="p-4 border-b border-border bg-gradient-to-r from-primary/15 to-transparent">
                            <div className="text-[10px] text-primary font-bold tracking-widest uppercase mb-1">STEP 1 — CHECK IN</div>
                            <div className="text-sm font-bold">{isVid ? 'BMW Tygervalley' : 'Audi V&A Waterfront'}</div>
                            <div className="text-[10px] text-muted">05 Mar 2026 · {isVid ? 'Tygervalley, Cape Town' : 'V&A Waterfront, Cape Town'}</div>
                            <div className="flex items-center gap-1 mt-2">
                                {(isVid ? ['A', 'J', 'L'] : ['D', 'K']).map((init, i) => (
                                    <div key={i} className="w-5 h-5 rounded-full bg-primary/30 border border-primary/40 text-[9px] font-bold flex items-center justify-center">
                                        {init}
                                    </div>
                                ))}
                                <span className="text-[9px] text-muted ml-1">
                                    {isVid ? 'Altus, Jordan, Lance' : 'Devon, Kyle'}
                                </span>
                            </div>
                        </div>

                        <div className="p-4">
                            <Field label="Arrival Time">
                                <div className="bg-black/40 border border-border rounded-lg px-3 py-1.5 text-sm font-mono">
                                    {isVid ? '06:42' : '08:00'}
                                </div>
                            </Field>

                            <Field label={isVid ? 'Vehicles Expected' : 'Units to Photograph'}>
                                <NumberStepper value={isVid ? 8 : 12} />
                            </Field>

                            <Field label={isVid ? 'Vehicles Ready to Shoot' : 'Units Ready'}>
                                <NumberStepper value={isVid ? 6 : 12} />
                            </Field>

                            {isVid && (
                                <div className="flex items-start gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-2.5 py-2 mb-3">
                                    <AlertTriangle size={11} className="text-yellow-500 shrink-0 mt-0.5" />
                                    <p className="text-[10px] text-yellow-400">
                                        2 vehicles not ready — explanation required below.
                                    </p>
                                </div>
                            )}

                            <Field label={isVid ? 'Delay Notes (Required)' : 'Notes (Optional)'}>
                                <div className={`bg-black/40 rounded-lg px-3 py-1.5 text-xs text-muted/60 min-h-[34px] border ${isVid ? 'border-yellow-500/40' : 'border-border'}`}>
                                    {isVid ? '2 vehicles still in transit from dealer...' : ''}
                                </div>
                            </Field>

                            <button className="w-full mt-2 bg-primary text-background text-xs py-2.5 rounded-xl font-bold">
                                Submit Check-In →
                            </button>
                        </div>
                    </div>

                    {/* CHECK OUT */}
                    <div className="bg-card border border-border rounded-2xl overflow-hidden">
                        <div className="p-4 border-b border-border bg-gradient-to-r from-secondary/15 to-transparent">
                            <div className="text-[10px] text-secondary font-bold tracking-widest uppercase mb-1">STEP 2 — CHECK OUT</div>
                            <div className="text-sm font-bold">{isVid ? 'BMW Tygervalley' : 'Audi V&A Waterfront'}</div>
                            <div className="bg-black/30 border border-border rounded-lg px-3 py-1.5 mt-2 text-[10px] text-muted">
                                ✅ Checked in: {isVid ? '06:42 AM' : '08:00 AM'} · {isVid ? '6 of 8 ready' : '12 of 12 ready'}
                            </div>
                        </div>

                        <div className="p-4">
                            <Field label="Departure Time">
                                <div className="bg-black/40 border border-border rounded-lg px-3 py-1.5 text-sm font-mono">
                                    {isVid ? '11:30' : '13:00'}
                                </div>
                            </Field>

                            <Field label={isVid ? 'Vehicles Shot' : 'Units Photographed'}>
                                <NumberStepper value={isVid ? 6 : 12} />
                            </Field>

                            <Field label="Footage Uploaded to Google Drive">
                                <div className="flex items-center gap-3 py-1">
                                    <Toggle on={true} />
                                    <span className="text-xs text-muted">Yes — footage synced</span>
                                </div>
                            </Field>

                            <Field label="End-of-Day Notes (Optional)">
                                <div className="bg-black/40 border border-border rounded-lg px-3 py-2 text-xs text-muted/60 min-h-[34px]">
                                    {isVid ? 'All vehicles wrapped on schedule.' : 'Studio backdrop needed for next shoot.'}
                                </div>
                            </Field>

                            <button className="w-full mt-2 bg-secondary text-background text-xs py-2.5 rounded-xl font-bold">
                                Submit Check-Out →
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </SlideWrapper>
    );
}
