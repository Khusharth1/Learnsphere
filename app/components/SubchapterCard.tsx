'use client';

import { Icon } from "@iconify/react";
import ProgressBar from "@/app/components/ProgressBar";
import StatusBadge from "@/app/components/StatusBadge";
import { motion } from "framer-motion";
import type { Subchapter } from "@/lib/learningData";

interface SubchapterCardProps {
  subchapter: Subchapter;
  onWatch?: (id: string) => void;
  onPractice?: (id: string) => void;
  onQuiz?: (id: string) => void;
  isLocked?: boolean;
}

export default function SubchapterCard({ subchapter, onWatch, onPractice, onQuiz, isLocked = false }: SubchapterCardProps) {
  const handle = (fn: ((id: string) => void) | undefined) => () => {
    if (isLocked) return;
    if (fn) fn(subchapter.id);
  };

  return (
    <motion.div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)]" whileHover={{ y: -2 }} title={isLocked ? "Complete previous lesson to unlock" : undefined} aria-locked={isLocked}>
      {/* Lock overlay */}
      {isLocked &&
      <div data-editor-id="app/components/SubchapterCard.tsx:27:9" className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--card)]/80 to-[var(--card)]/60 backdrop-blur-[1px] flex items-center justify-center z-10 border border-dashed border-[var(--border)]">
          <div data-editor-id="app/components/SubchapterCard.tsx:28:11" className="flex items-center gap-2 text-[var(--muted)] text-xs">
            <Icon icon="mdi:lock" className="text-base" />
            <span data-editor-id="app/components/SubchapterCard.tsx:30:13">Complete previous lesson to unlock</span>
          </div>
        </div>
      }
      <div className="bg-[var(--card)] rounded-2xl p-4 border border-[var(--border)] transition-colors duration-200">
        <div data-editor-id="app/components/SubchapterCard.tsx:23:7" className="flex items-start justify-between mb-2">
          <div data-editor-id="app/components/SubchapterCard.tsx:24:9">
            <h5 data-editor-id="app/components/SubchapterCard.tsx:25:11" className="text-sm font-medium text-[var(--text)]">{subchapter.title}</h5>
            <div data-editor-id="app/components/SubchapterCard.tsx:26:11" className="mt-1 flex items-center gap-2">
              <StatusBadge status={subchapter.status} />
              <span data-editor-id="app/components/SubchapterCard.tsx:28:13" className="text-[10px] md:text-xs text-[var(--muted)]">{subchapter.xp} XP</span>
            </div>
          </div>
        </div>

        <div data-editor-id="app/components/SubchapterCard.tsx:33:7" className="mt-2">
          <ProgressBar value={subchapter.progress} ariaLabel={`${subchapter.title} progress`} />
        </div>

        <div data-editor-id="app/components/SubchapterCard.tsx:37:7" className="mt-4 grid grid-cols-3 gap-2">
          <button data-editor-id="app/components/SubchapterCard.tsx:38:9"
          className="flex items-center justify-center gap-1 text-xs py-2 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] hover:bg-[var(--primary)]/20 focus:outline-none focus:ring-2 focus:ring-[var(--secondary)] disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handle(onWatch)}
          disabled={isLocked}
          aria-label={`Watch animated lesson for ${subchapter.title}`}>

            <Icon icon="mdi:play-circle" className="text-base" />
            <span data-editor-id="app/components/SubchapterCard.tsx:44:11">Watch</span>
          </button>
          <button data-editor-id="app/components/SubchapterCard.tsx:46:9"
          className="flex items-center justify-center gap-1 text-xs py-2 rounded-xl bg-[var(--secondary)]/10 text-[var(--secondary)] hover:bg-[var(--secondary)]/20 focus:outline-none focus:ring-2 focus:ring-[var(--secondary)] disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handle(onPractice)}
          disabled={isLocked}
          aria-label={`Practice coding for ${subchapter.title}`}>

            <Icon icon="mdi:code-tags" className="text-base" />
            <span data-editor-id="app/components/SubchapterCard.tsx:52:11">Practice</span>
          </button>
          <button data-editor-id="app/components/SubchapterCard.tsx:54:9"
          className="flex items-center justify-center gap-1 text-xs py-2 rounded-xl bg-[var(--gold)]/10 text-[#8a6c00] hover:bg-[var(--gold)]/20 focus:outline-none focus:ring-2 focus:ring-[var(--secondary)] disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handle(onQuiz)}
          disabled={isLocked}
          aria-label={`Take quiz for ${subchapter.title}`}>

            <Icon icon="mdi:quiz" className="text-base" />
            <span data-editor-id="app/components/SubchapterCard.tsx:60:11">Quiz</span>
          </button>
        </div>
      </div>
    </motion.div>);

}