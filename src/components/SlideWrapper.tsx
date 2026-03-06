import { motion } from 'framer-motion';
import React from 'react';

export default function SlideWrapper({ children, className = "" }: { children: React.ReactNode, className?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`relative w-full h-full flex flex-col justify-center px-12 md:px-24 py-16 ${className}`}
        >
            {children}
        </motion.div>
    );
}
