'use client';

import type { ModuleStatus } from "@/lib/learningData";

interface StatusBadgeProps {
  status: ModuleStatus;
}

const colorMap: Record<ModuleStatus, string> = {
  "Unlocked": "bg-blue-50 text-blue-600 border-blue-200",
  "In Progress": "bg-yellow-50 text-yellow-700 border-yellow-200",
  "Completed": "bg-green-50 text-green-700 border-green-200"
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span data-editor-id="app/components/StatusBadge.tsx:17:5" className={`text-[10px] md:text-xs px-2 py-1 rounded-full border ${colorMap[status]}`}>{status}</span>);

}