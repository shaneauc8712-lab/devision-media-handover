import SlideWrapper from '../components/SlideWrapper';
import { motion } from 'framer-motion';

export default function TitleSlide() {
    return (
        <SlideWrapper className="items-center text-center">
            <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-[80px] md:text-[110px] font-black leading-[0.9] tracking-tighter mb-8 bg-gradient-to-br from-foreground to-muted bg-clip-text text-transparent"
            >
                CENTRALIZED<br />
                <span className="text-primary bg-none">OPS</span> DASHBOARD
            </motion.h1>
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="text-[24px] md:text-[30px] text-muted max-w-3xl"
            >
                We don't just create content – we craft legacies.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-16 text-foreground border border-secondary/50 bg-secondary/10 px-8 py-3 rounded-full uppercase tracking-widest text-sm font-bold shadow-[0_0_30px_-5px_var(--color-secondary)]"
            >
                System Handover • Devyn & Shane
            </motion.div>
        </SlideWrapper>
    );
}
