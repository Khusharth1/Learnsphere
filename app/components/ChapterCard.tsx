'use client';

import { Icon } from "@iconify/react";
import ProgressBar from "@/app/components/ProgressBar";
import StatusBadge from "@/app/components/StatusBadge";
import SubchapterCard from "@/app/components/SubchapterCard";
import { motion } from "framer-motion";
import type { Chapter } from "@/lib/learningData";
import { useState } from "react";

interface ChapterCardProps {
  chapter: Chapter;
  isLocked?: boolean;
  isSubLocked?: (index: number) => boolean;
  onWatch?: (id: string) => void;
  onPractice?: (id: string) => void;
  onQuiz?: (id: string) => void;
}

export default function ChapterCard({ chapter, isLocked = false, isSubLocked, onWatch, onPractice, onQuiz }: ChapterCardProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <motion.div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)]" whileHover={{ y: -2 }} title={isLocked ? "Complete previous chapter to unlock" : undefined} aria-locked={isLocked}>
      {isLocked &&
      <div data-editor-id="app/components/ChapterCard.tsx:26:9" className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--card)]/80 to-[var(--card)]/60 backdrop-blur-[1px] flex items-center justify-center z-10 border border-dashed border-[var(--border)]">
          <div data-editor-id="app/components/ChapterCard.tsx:27:11" className="flex items-center gap-2 text-[var(--muted)] text-xs">
            <Icon icon="mdi:lock" className="text-base" />
            <span data-editor-id="app/components/ChapterCard.tsx:29:13">Complete previous chapter to unlock</span>
          </div>
        </div>
      }
      <div className="bg-[var(--card)] rounded-2xl p-4 border border-[var(--border)] transition-colors duration-200">
        <div data-editor-id="app/components/ChapterCard.tsx:20:7" className="flex items-start justify-between">
          <div data-editor-id="app/components/ChapterCard.tsx:21:9" className="flex items-start gap-3">
            <button data-editor-id="app/components/ChapterCard.tsx:22:11"
            className="p-2 rounded-xl bg-[var(--bg)] hover:bg-[var(--card)] focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
            onClick={() => setExpanded((e) => !e)}
            aria-label={expanded ? 'Collapse chapter' : 'Expand chapter'}>

              <Icon icon={expanded ? 'mdi:chevron-up' : 'mdi:chevron-down'} className="text-lg text-[var(--muted)]" />
            </button>
            <div data-editor-id="app/components/ChapterCard.tsx:29:11">
              <h4 data-editor-id="app/components/ChapterCard.tsx:30:13" className="text-sm md:text-base font-medium text-[var(--text)]">{chapter.title}</h4>
              <div data-editor-id="app/components/ChapterCard.tsx:31:13" className="mt-1 flex items-center gap-2">
                <StatusBadge status={chapter.status} />
                <span data-editor-id="app/components/ChapterCard.tsx:33:15" className="text-[10px] md:text-xs text-[var(--muted)]">{chapter.subchapters.length} subchapters</span>
              </div>
            </div>
          </div>
          <div data-editor-id="app/components/ChapterCard.tsx:37:9" className="w-40 max-w-full">
            <ProgressBar value={chapter.progress} ariaLabel={`${chapter.title} progress`} />
          </div>
        </div>

        {expanded &&
        <div data-editor-id="app/components/ChapterCard.tsx:43:9" className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {chapter.subchapters.map((s, idx) =>
          <SubchapterCard
            key={s.id}
            subchapter={s}
            isLocked={isLocked || (isSubLocked ? isSubLocked(idx) : false)}
            onWatch={onWatch}
            onPractice={onPractice}
            onQuiz={onQuiz} />

          )}
          </div>
        }
      </div>
    </motion.div>);

}