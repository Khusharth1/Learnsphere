'use client';

import { motion } from "framer-motion";

interface ProgressBarProps {
  value: number; // 0-100
  label?: string;
  ariaLabel?: string;
}

export default function ProgressBar({ value, label, ariaLabel }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div data-editor-id="app/components/ProgressBar.tsx:14:5" className="w-full" aria-label={ariaLabel}>
      {label && <div data-editor-id="app/components/ProgressBar.tsx:15:17" className="flex justify-between text-xs text-[var(--muted)] mb-1"><span data-editor-id="app/components/ProgressBar.tsx:15:82">{label}</span><span data-editor-id="app/components/ProgressBar.tsx:15:102">{clamped}%</span></div>}
      <div data-editor-id="app/components/ProgressBar.tsx:16:7" className="w-full bg-[var(--track)] rounded-full h-2 overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={clamped}>
        <motion.div
          className="bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] h-2 rounded-full shadow-[0_0_12px_rgba(64,196,255,0.45)]"
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.8 }} />
      </div>
    </div>);

}