import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';
import { Video, Camera, Edit3 } from 'lucide-react';

/* ─── Types ──────────────────────────────────────────────────────────────── */

interface TeamMember {
    name: string;
    role: 'videographer' | 'photographer' | 'editor';
    shootingCurrent: number;
    shootingTarget: number;
    editingCurrent?: number;
    editingTarget?: number;
    photoCurrent?: number;
    photoTarget?: number;
    status: 'on-track' | 'at-risk' | 'over-capacity';
    queue: number;
    turnaround: string;
}

/* ─── Data ───────────────────────────────────────────────────────────────── */

const members: TeamMember[] = [
    {
        name: 'Altus van der Berg',
        role: 'videographer',
        shootingCurrent: 8,
        shootingTarget: 10,
        editingCurrent: 6,
        editingTarget: 8,
        status: 'on-track',
        queue: 2,
        turnaround: '1.8d',
    },
    {
        name: 'Jordan Britts',
        role: 'videographer',
        shootingCurrent: 7,
        shootingTarget: 10,
        editingCurrent: 9,
        editingTarget: 8,
        status: 'at-risk',
        queue: 4,
        turnaround: '2.3d',
    },
    {
        name: 'Lance Warburton',
        role: 'videographer',
        shootingCurrent: 10,
        shootingTarget: 10,
        editingCurrent: 8,
        editingTarget: 8,
        status: 'over-capacity',
        queue: 1,
        turnaround: '1.2d',
    },
    {
        name: 'Devon Ferreira',
        role: 'photographer',
        photoCurrent: 45,
        photoTarget: 60,
        shootingCurrent: 45,
        shootingTarget: 60,
        status: 'on-track',
        queue: 0,
        turnaround: '0.8d',
    },
    {
        name: 'Kyle Adams',
        role: 'editor',
        shootingCurrent: 14,
        shootingTarget: 16,
        status: 'at-risk',
        queue: 5,
        turnaround: '3.1d',
    },
];

/* ─── Sub-components ─────────────────────────────────────────────────────── */

function QuotaBar({ current, target, color }: { current: number; target: number; color: string }) {
    const pct = Math.min((current / target) * 100, 100);
    return (
        <div className="flex items-center gap-1.5">
            <div className="flex-1 bg-white/10 rounded-full h-1.5 overflow-hidden">
                <div className={`h-1.5 rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
            </div>
            <span className="text-[10px] font-mono text-muted w-10 text-right shrink-0">
                {current}/{target}
            </span>
        </div>
    );
}

function StatusBadge({ status }: { status: TeamMember['status'] }) {
    const map = {
        'on-track': 'bg-success/20 text-success border-success/30',
        'at-risk': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
        'over-capacity': 'bg-destructive/20 text-destructive border-destructive/30',
    };
    const labels = {
        'on-track': 'On Track',
        'at-risk': 'At Risk',
        'over-capacity': 'Over Capacity',
    };
    return (
        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${map[status]}`}>
            {labels[status]}
        </span>
    );
}

function RoleIcon({ role }: { role: TeamMember['role'] }) {
    if (role === 'videographer') return <Video size={11} className="text-primary" />;
    if (role === 'photographer') return <Camera size={11} className="text-secondary" />;
    return <Edit3 size={11} className="text-yellow-400" />;
}

/* ─── Main Slide ─────────────────────────────────────────────────────────── */

export default function DashboardTeamSlide() {
    return (
        <SlideWrapper className="py-10">
            {/* Header */}
            <div className="flex items-end justify-between mb-5">
                <div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-[10px] text-yellow-400 font-bold tracking-widest uppercase bg-yellow-400/10 border border-yellow-400/30 px-3 py-1 rounded-full inline-block mb-3"
                    >
                        Team View
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 }}
                        className="text-[40px] font-black leading-tight tracking-tight"
                    >
                        WORKLOAD{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-primary">FAIRNESS MATRIX</span>
                    </motion.h2>
                </div>

                {/* Legend */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.15 }}
                    className="flex items-center gap-4 text-[11px] text-muted"
                >
                    {[
                        { color: 'bg-success', label: 'On Track (0–79%)' },
                        { color: 'bg-yellow-500', label: 'At Risk (80–99%)' },
                        { color: 'bg-destructive', label: 'Over Capacity (100%+)' },
                    ].map(l => (
                        <div key={l.label} className="flex items-center gap-1.5">
                            <div className={`w-2 h-2 rounded-full ${l.color}`} />
                            {l.label}
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Role filters */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex gap-2 mb-5"
            >
                {[
                    { id: 'vid', Icon: Video, label: 'Videographers', active: true },
                    { id: 'photo', Icon: Camera, label: 'Photographers', active: false },
                    { id: 'edit', Icon: Edit3, label: 'Editors', active: false },
                ].map(f => (
                    <div
                        key={f.id}
                        className={`flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border font-medium transition-all ${f.active
                            ? 'bg-primary/20 border-primary/50 text-primary'
                            : 'border-border text-muted'
                            }`}
                    >
                        <f.Icon size={11} />
                        {f.label}
                    </div>
                ))}
            </motion.div>

            {/* Table */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
                {/* Table header */}
                <div className="grid grid-cols-[2fr_1fr_2fr_1fr_1fr_1fr] gap-4 px-5 py-3 border-b border-border text-[10px] text-muted font-bold uppercase tracking-widest">
                    <div>Team Member</div>
                    <div>Role</div>
                    <div>Monthly Quota</div>
                    <div>Queue Depth</div>
                    <div>Avg Turnaround</div>
                    <div>Status</div>
                </div>

                {/* Rows */}
                {members.map((m, i) => (
                    <motion.div
                        key={m.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.12 + i * 0.06 }}
                        className="grid grid-cols-[2fr_1fr_2fr_1fr_1fr_1fr] gap-4 px-5 py-3.5 border-b border-border/50 last:border-0 hover:bg-white/2 transition-colors items-center"
                    >
                        {/* Name + avatar */}
                        <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                                {m.name[0]}
                            </div>
                            <span className="text-sm font-medium truncate">{m.name}</span>
                        </div>

                        {/* Role */}
                        <div className="flex items-center gap-1.5">
                            <RoleIcon role={m.role} />
                            <span className="text-xs text-muted capitalize">{m.role}</span>
                        </div>

                        {/* Quota bars */}
                        <div className="space-y-1.5">
                            {m.role === 'videographer' && (
                                <>
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-[9px] text-muted w-10 shrink-0 flex items-center gap-0.5"><Video size={9} /> Shoot</span>
                                        <QuotaBar
                                            current={m.shootingCurrent}
                                            target={m.shootingTarget}
                                            color={
                                                m.shootingCurrent / m.shootingTarget >= 1 ? 'bg-destructive' :
                                                    m.shootingCurrent / m.shootingTarget >= 0.8 ? 'bg-yellow-500' : 'bg-success'
                                            }
                                        />
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-[9px] text-muted w-10 shrink-0 flex items-center gap-0.5"><Edit3 size={9} /> Edit</span>
                                        <QuotaBar
                                            current={m.editingCurrent ?? 0}
                                            target={m.editingTarget ?? 1}
                                            color={
                                                (m.editingCurrent ?? 0) / (m.editingTarget ?? 1) >= 1 ? 'bg-destructive' :
                                                    (m.editingCurrent ?? 0) / (m.editingTarget ?? 1) >= 0.8 ? 'bg-yellow-500' : 'bg-success'
                                            }
                                        />
                                    </div>
                                </>
                            )}
                            {m.role === 'photographer' && (
                                <div className="flex items-center gap-1.5">
                                    <span className="text-[9px] text-muted w-10 shrink-0 flex items-center gap-0.5"><Camera size={9} /> Units</span>
                                    <QuotaBar
                                        current={m.photoCurrent ?? 0}
                                        target={m.photoTarget ?? 1}
                                        color={
                                            (m.photoCurrent ?? 0) / (m.photoTarget ?? 1) >= 1 ? 'bg-destructive' :
                                                (m.photoCurrent ?? 0) / (m.photoTarget ?? 1) >= 0.8 ? 'bg-yellow-500' : 'bg-success'
                                        }
                                    />
                                </div>
                            )}
                            {m.role === 'editor' && (
                                <div className="flex items-center gap-1.5">
                                    <span className="text-[9px] text-muted w-10 shrink-0 flex items-center gap-0.5"><Edit3 size={9} /> Edits</span>
                                    <QuotaBar
                                        current={m.shootingCurrent}
                                        target={m.shootingTarget}
                                        color={
                                            m.shootingCurrent / m.shootingTarget >= 1 ? 'bg-destructive' :
                                                m.shootingCurrent / m.shootingTarget >= 0.8 ? 'bg-yellow-500' : 'bg-success'
                                        }
                                    />
                                </div>
                            )}
                        </div>

                        {/* Queue */}
                        <div className="text-sm font-mono font-bold text-center">
                            {m.queue > 0 ? (
                                <span className={m.queue >= 4 ? 'text-destructive' : m.queue >= 2 ? 'text-yellow-400' : 'text-muted'}>
                                    {m.queue}
                                </span>
                            ) : <span className="text-muted/40">—</span>}
                        </div>

                        {/* Turnaround */}
                        <div className="text-sm font-mono font-bold text-center text-muted">
                            {m.turnaround}
                        </div>

                        {/* Status */}
                        <div>
                            <StatusBadge status={m.status} />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Footer callout */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 flex items-center gap-3 text-xs text-muted"
            >
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0" />
                <span>
                    Videographers get <strong className="text-foreground">dual quota bars</strong> — shooting targets and editing targets tracked separately. Color shifts to red when over capacity.
                </span>
            </motion.div>
        </SlideWrapper>
    );
}
