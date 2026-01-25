'use client';

import { Icon } from "@iconify/react";
import ModuleCard from "@/app/components/ModuleCard";
import ProgressBar from "@/app/components/ProgressBar";
import type { Subject, ModuleItem } from "@/lib/learningData";

interface ModuleListProps {
  subject: Subject;
  onBack: () => void;
}

export default function ModuleList({ subject, onBack }: ModuleListProps) {
  // Derive module-like items from chapters for back-compat usage
  const modules: ModuleItem[] = subject.chapters.map((ch) => {
    const xp = ch.subchapters.reduce((acc, s) => acc + s.xp, 0);
    const status = ch.progress === 100 ? 'Completed' : ch.progress > 0 ? 'In Progress' : 'Unlocked';
    return { id: ch.id, title: ch.title, xp, status, progress: ch.progress };
  });

  return (
    <div data-editor-id="app/components/ModuleList.tsx:22:5">
      <div data-editor-id="app/components/ModuleList.tsx:23:7" className="flex items-center justify-between mb-4">
        <div data-editor-id="app/components/ModuleList.tsx:24:9" className="flex items-center gap-3">
          <button data-editor-id="app/components/ModuleList.tsx:25:11"
          className="p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#40C4FF]"
          onClick={onBack}
          aria-label="Back to subjects">

            <Icon icon="mdi:arrow-left" className="text-xl text-gray-600" />
          </button>
          <div data-editor-id="app/components/ModuleList.tsx:32:11">
            <h3 data-editor-id="app/components/ModuleList.tsx:33:13" className="text-lg md:text-xl font-medium text-gray-900">{subject.name}</h3>
            <div data-editor-id="app/components/ModuleList.tsx:34:13" className="w-56 max-w-full">
              <ProgressBar value={subject.progress} ariaLabel={`${subject.name} overall progress`} />
            </div>
          </div>
        </div>
      </div>

      <div data-editor-id="app/components/ModuleList.tsx:41:7" className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div data-editor-id="app/components/ModuleList.tsx:42:9" className="flex items-center justify-between mb-3">
          <h4 data-editor-id="app/components/ModuleList.tsx:43:11" className="text-sm md:text-base font-medium text-gray-900">Chapters</h4>
          <span data-editor-id="app/components/ModuleList.tsx:44:11" className="hidden md:inline text-xs text-gray-500">{modules.length} total</span>
        </div>
        <div data-editor-id="app/components/ModuleList.tsx:46:9" className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {modules.map((m) =>
          <ModuleCard
            key={m.id}
            module={m}
            onWatch={() => {}}
            onPractice={() => {}}
            onQuiz={() => {}} />

          )}
        </div>
      </div>
    </div>);

}