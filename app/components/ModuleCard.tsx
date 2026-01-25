'use client';

import { Icon } from "@iconify/react";
import ProgressBar from "@/app/components/ProgressBar";
import StatusBadge from "@/app/components/StatusBadge";
import { motion } from "framer-motion";
import type { ModuleItem } from "@/lib/learningData";

interface ModuleCardProps {
  module: ModuleItem;
  onWatch: (id: string) => void;
  onPractice: (id: string) => void;
  onQuiz: (id: string) => void;
}

export default function ModuleCard({ module, onWatch, onPractice, onQuiz }: ModuleCardProps) {
  return (
    <motion.div
      className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
      whileHover={{ y: -2 }}>

      <div data-editor-id="app/components/ModuleCard.tsx:22:7" className="flex items-start justify-between mb-2">
        <div data-editor-id="app/components/ModuleCard.tsx:23:9">
          <h4 data-editor-id="app/components/ModuleCard.tsx:24:11" className="text-sm md:text-base font-medium text-gray-900">{module.title}</h4>
          <div data-editor-id="app/components/ModuleCard.tsx:25:11" className="mt-1 flex items-center gap-2">
            <StatusBadge status={module.status} />
            <span data-editor-id="app/components/ModuleCard.tsx:27:13" className="text-[10px] md:text-xs text-gray-500">{module.xp} XP</span>
          </div>
        </div>
      </div>

      <div data-editor-id="app/components/ModuleCard.tsx:32:7" className="mt-3">
        <ProgressBar value={module.progress} ariaLabel={`${module.title} progress`} />
      </div>

      <div data-editor-id="app/components/ModuleCard.tsx:36:7" className="mt-4 grid grid-cols-3 gap-2">
        <button data-editor-id="app/components/ModuleCard.tsx:37:9"
        className="flex items-center justify-center gap-1 text-xs py-2 rounded-xl bg-[#00C853]/10 text-[#00C853] hover:bg-[#00C853]/20 focus:outline-none focus:ring-2 focus:ring-[#40C4FF]"
        onClick={() => onWatch(module.id)}
        aria-label={`Watch animated lesson for ${module.title}`}>

          <Icon icon="mdi:play-circle" className="text-base" />
          <span data-editor-id="app/components/ModuleCard.tsx:43:11">Watch</span>
        </button>
        <button data-editor-id="app/components/ModuleCard.tsx:45:9"
        className="flex items-center justify-center gap-1 text-xs py-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-[#40C4FF]"
        onClick={() => onPractice(module.id)}
        aria-label={`Practice coding for ${module.title}`}>

          <Icon icon="mdi:code-tags" className="text-base" />
          <span data-editor-id="app/components/ModuleCard.tsx:51:11">Practice</span>
        </button>
        <button data-editor-id="app/components/ModuleCard.tsx:53:9"
        className="flex items-center justify-center gap-1 text-xs py-2 rounded-xl bg-yellow-50 text-yellow-700 hover:bg-yellow-100 focus:outline-none focus:ring-2 focus:ring-[#40C4FF]"
        onClick={() => onQuiz(module.id)}
        aria-label={`Take quiz for ${module.title}`}>

          <Icon icon="mdi:quiz" className="text-base" />
          <span data-editor-id="app/components/ModuleCard.tsx:59:11">Quiz</span>
        </button>
      </div>
    </motion.div>);

}