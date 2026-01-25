'use client';

import { Icon } from "@iconify/react";
import ProgressBar from "@/app/components/ProgressBar";
import { motion } from "framer-motion";

interface SubjectPreview {
  id: string;
  name: string;
  icon: string;
  progress: number;
}

interface SubjectCardProps {
  subject: SubjectPreview;
  onSelect: (id: string) => void;
}

export default function SubjectCard({ subject, onSelect }: SubjectCardProps) {
  return (
    <motion.button
      className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] hover:shadow-[0_0_30px_rgba(64,196,255,0.35)] text-left focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(subject.id)}
      aria-label={`Open ${subject.name} subject`}>

      <div className="bg-[var(--card)] rounded-2xl p-4 border border-[var(--border)] transition-colors duration-200">
        <div data-editor-id="app/components/SubjectCard.tsx:28:7" className="flex items-center space-x-3 mb-3">
          <div data-editor-id="app/components/SubjectCard.tsx:29:9" className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)]/20 to-[var(--secondary)]/20 flex items-center justify-center">
            <Icon icon={subject.icon} className="text-[var(--primary)] text-xl drop-shadow-[0_0_8px_rgba(0,200,83,0.35)]" />
          </div>
          <div data-editor-id="app/components/SubjectCard.tsx:32:9">
            <h3 data-editor-id="app/components/SubjectCard.tsx:33:11" className="text-sm md:text-base font-medium text-[var(--text)]">{subject.name}</h3>
            <p data-editor-id="app/components/SubjectCard.tsx:34:11" className="text-xs text-[var(--muted)]">Subject</p>
          </div>
        </div>
        <ProgressBar value={subject.progress} ariaLabel={`${subject.name} progress`} />
        <div data-editor-id="app/components/SubjectCard.tsx:38:7" className="mt-3 flex justify-end">
          <span data-editor-id="app/components/SubjectCard.tsx:39:9" className="inline-flex items-center text-xs text-[var(--primary)] group-hover:text-[var(--secondary)] transition-colors">
            <Icon icon="mdi:arrow-right" className="mr-1" />
            <span data-editor-id="app/components/SubjectCard.tsx:41:11">{subject.progress > 0 ? "Continue" : "Start Learning"}</span>
          </span>
        </div>
      </div>
    </motion.button>);

}