'use client';

import SubjectCard from "@/app/components/SubjectCard";

interface SubjectPreview {
  id: string;
  name: string;
  icon: string;
  progress: number;
}

interface SubjectGridProps {
  subjects: SubjectPreview[];
  onSelect: (id: string) => void;
}

export default function SubjectGrid({ subjects, onSelect }: SubjectGridProps) {
  return (
    <div data-editor-id="app/components/SubjectGrid.tsx:19:5">
      <div data-editor-id="app/components/SubjectGrid.tsx:20:7" className="mb-4">
        <h2 data-editor-id="app/components/SubjectGrid.tsx:21:9" className="text-lg md:text-xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">Select a Subject to Begin Learning</h2>
        <p data-editor-id="app/components/SubjectGrid.tsx:22:9" className="text-xs text-[var(--muted)] mt-1">Complete chapters sequentially to unlock the next ones.</p>
      </div>
      <div data-editor-id="app/components/SubjectGrid.tsx:23:7" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((s) =>
        <SubjectCard key={s.id} subject={s} onSelect={onSelect} />
        )}
      </div>
    </div>);

}