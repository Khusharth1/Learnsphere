'use client';

import { Icon } from "@iconify/react";
import ProgressBar from "@/app/components/ProgressBar";
import ChapterCard from "@/app/components/ChapterCard";
import type { Subject } from "@/lib/learningData";

interface ChapterListProps {
  subject: Subject;
  onBack: () => void;
  // Map of subchapterId -> progress (0-100) and earnedXp to compute ranks
  progressMap?: Record<string, {progress: number;earnedXp: number;status: "Unlocked" | "In Progress" | "Completed";}>;
  onWatch?: (id: string) => void;
  onPractice?: (id: string) => void;
  onQuiz?: (id: string) => void;
}

function rankFromXp(xp: number): {label: string;color: string;} {
  if (xp >= 2000) return { label: "Platinum", color: "bg-gradient-to-r from-gray-300 to-gray-400 text-gray-900" };
  if (xp >= 1000) return { label: "Gold", color: "bg-gradient-to-r from-[#FFD700] to-orange-300 text-yellow-900" };
  if (xp >= 500) return { label: "Silver", color: "bg-gradient-to-r from-gray-200 to-gray-300 text-gray-800" };
  return { label: "Bronze", color: "bg-gradient-to-r from-orange-200 to-orange-300 text-orange-900" };
}

export default function ChapterList({ subject, onBack, progressMap, onWatch, onPractice, onQuiz }: ChapterListProps) {
  // Helpers using progressMap
  const getSubProgress = (subId: string) => progressMap?.[subId]?.progress ?? 0;
  const isSubCompleted = (subId: string) => getSubProgress(subId) >= 100;
  const chapterProgress = (chapterIndex: number) => {
    const chapter = subject.chapters[chapterIndex];
    if (!chapter) return 0;
    const vals = chapter.subchapters.map((s) => getSubProgress(s.id));
    if (vals.length === 0) return 0;
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    return Math.round(avg);
  };
  const subjectProgress = () => {
    if (subject.chapters.length === 0) return 0;
    const vals = subject.chapters.map((_, i) => chapterProgress(i));
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    return Math.round(avg);
  };
  const isChapterCompleted = (chapterIndex: number) => {
    const chapter = subject.chapters[chapterIndex];
    return chapter.subchapters.every((s) => isSubCompleted(s.id));
  };
  const isChapterLocked = (chapterIndex: number) => {
    if (chapterIndex === 0) return false;
    return !isChapterCompleted(chapterIndex - 1);
  };
  const isSubLocked = (chapterIndex: number, subIndex: number) => {
    if (isChapterLocked(chapterIndex)) return true;
    if (subIndex === 0) return false;
    const prevSub = subject.chapters[chapterIndex].subchapters[subIndex - 1];
    return !isSubCompleted(prevSub.id);
  };

  const subjectXp = subject.chapters.reduce((acc, ch) => acc + ch.subchapters.reduce((a, s) => a + (progressMap?.[s.id]?.earnedXp ?? 0), 0), 0);
  const rank = rankFromXp(subjectXp);

  return (
    <div data-editor-id="app/components/ChapterList.tsx:15:5">
      <div data-editor-id="app/components/ChapterList.tsx:16:7" className="flex items-center justify-between mb-4">
        <div data-editor-id="app/components/ChapterList.tsx:17:9" className="flex items-center gap-3">
          <button data-editor-id="app/components/ChapterList.tsx:18:11"
          className="p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#40C4FF]"
          onClick={onBack}
          aria-label="Back to subjects">

            <Icon icon="mdi:arrow-left" className="text-xl text-gray-600" />
          </button>
          <div data-editor-id="app/components/ChapterList.tsx:25:11">
            <h3 data-editor-id="app/components/ChapterList.tsx:26:13" className="text-lg md:text-xl font-medium text-gray-900">{subject.name}</h3>
            <div data-editor-id="app/components/ChapterList.tsx:27:13" className="w-56 max-w-full">
              <ProgressBar value={subjectProgress()} ariaLabel={`${subject.name} overall progress`} />
            </div>
          </div>
        </div>
        <div data-editor-id="app/components/ChapterList.tsx:79:9" className="hidden md:flex items-center gap-3">
          <div data-editor-id="app/components/ChapterList.tsx:80:11" className={`px-3 py-2 rounded-xl text-xs font-medium ${rank.color}`}>
            <span data-editor-id="app/components/ChapterList.tsx:81:13">Rank: {rank.label}</span>
          </div>
          <div data-editor-id="app/components/ChapterList.tsx:83:11" className="px-3 py-2 rounded-xl bg-gray-50 border border-gray-100 text-xs text-gray-700">
            <span data-editor-id="app/components/ChapterList.tsx:84:13">{subjectXp} XP</span>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div data-editor-id="app/components/ChapterList.tsx:90:7" className="flex flex-wrap items-center gap-2 mb-3">
        {(() => {
          const allSubs = subject.chapters.flatMap((c) => c.subchapters);
          const watched = allSubs.filter((s) => (progressMap?.[s.id]?.progress ?? 0) >= 33).length;
          const practiced = allSubs.filter((s) => (progressMap?.[s.id]?.progress ?? 0) >= 66).length;
          const quizzed = allSubs.filter((s) => (progressMap?.[s.id]?.progress ?? 0) >= 100).length;
          return (
            <>
              <span data-editor-id="app/components/ChapterList.tsx:98:15" className="text-[10px] md:text-xs px-2 py-1 rounded-full border bg-green-50 text-green-700 border-green-200" title="Watched lessons">Lesson Master: {watched}</span>
              <span data-editor-id="app/components/ChapterList.tsx:99:15" className="text-[10px] md:text-xs px-2 py-1 rounded-full border bg-blue-50 text-blue-700 border-blue-200" title="Completed practices">Coding Champion: {practiced}</span>
              <span data-editor-id="app/components/ChapterList.tsx:100:15" className="text-[10px] md:text-xs px-2 py-1 rounded-full border bg-yellow-50 text-yellow-700 border-yellow-200" title="Completed quizzes">Quiz Pro: {quizzed}</span>
            </>);

        })()}
      </div>

      <div data-editor-id="app/components/ChapterList.tsx:34:7" className="space-y-3">
        {subject.chapters.map((chapter, idx) =>
        <ChapterCard
          key={chapter.id}
          chapter={{
            ...chapter,
            // Render progress/status from progressMap where applicable
            progress: chapterProgress(idx),
            status: isChapterCompleted(idx) ? 'Completed' : chapterProgress(idx) > 0 ? 'In Progress' : 'Unlocked',
            subchapters: chapter.subchapters.map((s) => ({
              ...s,
              progress: getSubProgress(s.id),
              status: getSubProgress(s.id) >= 100 ? 'Completed' : getSubProgress(s.id) > 0 ? 'In Progress' : 'Unlocked'
            }))
          }}
          isLocked={isChapterLocked(idx)}
          isSubLocked={(subIdx) => isSubLocked(idx, subIdx)}
          onWatch={onWatch}
          onPractice={onPractice}
          onQuiz={onQuiz} />

        )}
      </div>
    </div>);

}