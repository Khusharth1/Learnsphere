'use client';

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import SubjectGrid from "@/app/components/SubjectGrid";
import ChapterList from "@/app/components/ChapterList";
import { subjects as seedSubjects } from "@/lib/learningData";
import type { SubjectItem, ItemStatus } from "@/lib/learningData";
import { useTheme } from "@/app/components/ThemeProvider";

interface LearningScreenProps {
  setActiveScreen: (screen: string) => void;
}

interface SubProgress {
  progress: number; // 0-100
  status: ItemStatus;
  earnedXp: number; // cumulative XP awarded for this subchapter
}

type ProgressMap = Record<string, SubProgress>;

const STORAGE_KEY = "learnsphere_progress_v1";
const STREAK_KEY = "learnsphere_streak_v1";
const LAST_ACTIVE_KEY = "learnsphere_last_active_v1";
const SOUND_KEY = 'learnsphere_sound_enabled_v1';

function useLocalStorageProgress(initial: ProgressMap): [ProgressMap, (updater: (prev: ProgressMap) => ProgressMap) => void] {
  const [state, setState] = useState<ProgressMap>(() => {
    if (typeof window === 'undefined') return initial;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) as ProgressMap : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));} catch {}
  }, [state]);
  const update = (updater: (prev: ProgressMap) => ProgressMap) => setState((p) => updater(p));
  return [state, update];
}

function todayStr(): string {return new Date().toDateString();}

export default function LearningScreen({ setActiveScreen }: LearningScreenProps) {
  useTheme();
  const [subjects] = useState<SubjectItem[]>(seedSubjects);
  const [currentSubjectId, setCurrentSubjectId] = useState<string | null>(null);

  // Initialize progress map with zeros for all subchapters if not present
  const initialMap: ProgressMap = useMemo(() => {
    const map: ProgressMap = {};
    subjects.forEach((subj) => {
      subj.chapters.forEach((ch) => {
        ch.subchapters.forEach((s) => {
          map[s.id] = { progress: 0, status: 'Unlocked', earnedXp: 0 };
        });
      });
    });
    return map;
  }, [subjects]);

  const [progressMap, setProgressMap] = useLocalStorageProgress(initialMap);

  // Simple daily streak
  const [streak, setStreak] = useState<number>(0);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STREAK_KEY);
      if (raw) {
        const { count, last }: {count: number;last: string;} = JSON.parse(raw);
        const lastDay = new Date(last).toDateString();
        const today = todayStr();
        if (lastDay === today) setStreak(count);else
        {
          const yesterday = new Date(Date.now() - 86400000).toDateString();
          setStreak(lastDay === yesterday ? count + 1 : 1);
        }
      } else {
        setStreak(1);
      }
    } catch {
      setStreak(1);
    }
  }, []);
  useEffect(() => {
    try {window.localStorage.setItem(STREAK_KEY, JSON.stringify({ count: streak, last: todayStr() }));} catch {}
  }, [streak]);

  // Sound preference
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  useEffect(() => {
    try {
      const s = window.localStorage.getItem(SOUND_KEY);
      if (s !== null) setSoundEnabled(s === 'true');
    } catch { /* noop */ }
  }, []);
  useEffect(() => { try { window.localStorage.setItem(SOUND_KEY, String(soundEnabled)); } catch {} }, [soundEnabled]);

  // Confetti + toast state
  const [showConfetti, setShowConfetti] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const currentSubject = subjects.find((s) => s.id === currentSubjectId) || null;

  // Compute per-subject progress from progressMap for grid
  const computedSubjects = useMemo(() => {
    const chapterAvg = (chap: SubjectItem["chapters"][number]) => {
      const vals = chap.subchapters.map((s) => progressMap[s.id]?.progress ?? 0);
      if (vals.length === 0) return 0;
      return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
    };
    return subjects.map((subj) => {
      if (subj.chapters.length === 0) return subj;
      const chVals = subj.chapters.map((c) => chapterAvg(c));
      const overall = Math.round(chVals.reduce((a, b) => a + b, 0) / chVals.length);
      return { ...subj, progress: overall } as SubjectItem;
    });
  }, [subjects, progressMap]);

  // Helpers to lookup meta
  const findSubMeta = (subId: string): {xp: number;chapterIndex: number;subIndex: number;subjectId: string;title: string} | null => {
    for (const subj of subjects) {
      for (let ci = 0; ci < subj.chapters.length; ci++) {
        const ch = subj.chapters[ci];
        for (let si = 0; si < ch.subchapters.length; si++) {
          const s = ch.subchapters[si];
          if (s.id === subId) return { xp: s.xp, chapterIndex: ci, subIndex: si, subjectId: subj.id, title: `${subj.name} · ${ch.title} · ${s.title}` };
        }
      }
    }
    return null;
  };

  const storeLastActive = (meta: {subjectId: string; chapterIndex: number; subIndex: number; title: string}) => {
    try { window.localStorage.setItem(LAST_ACTIVE_KEY, JSON.stringify(meta)); } catch { /* noop */ }
  };

  // Action handlers that update progress and XP
  const updateSub = (subId: string, targetProgress: number, xpAward: (maxXp: number, prevEarned: number) => number, finalStatus?: ItemStatus) => {
    setProgressMap((prev) => {
      const existing = prev[subId] ?? { progress: 0, status: 'Unlocked' as ItemStatus, earnedXp: 0 };
      const newProgress = Math.max(existing.progress, targetProgress);
      const subMeta = findSubMeta(subId);
      const maxXp = subMeta?.xp ?? 0;
      const addXp = Math.max(0, xpAward(maxXp, existing.earnedXp));
      const earnedXp = Math.min(maxXp, existing.earnedXp + addXp);
      const status: ItemStatus = finalStatus ?? (newProgress >= 100 ? 'Completed' : 'In Progress');
      return { ...prev, [subId]: { progress: newProgress, status, earnedXp } };
    });
    setStreak((s) => Math.max(1, s));
  };

  // Unlock animation when finishing a chapter by completing its last subchapter quiz
  const playDing = () => {
    if (!soundEnabled) return;
    try {
      const Ctx = (window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext }).AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = 660;
      o.connect(g);
      g.connect(ctx.destination);
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
      o.start();
      o.stop(ctx.currentTime + 0.3);
    } catch { /* noop */ }
  };

  const maybeShowUnlockAnimation = (meta: {subjectId: string;chapterIndex: number;subIndex: number;}) => {
    const subj = subjects.find((s) => s.id === meta.subjectId);
    if (!subj) return;
    const ch = subj.chapters[meta.chapterIndex];
    const allDone = ch.subchapters.every((s) => (progressMap[s.id]?.progress ?? 0) >= 100 || s.id === subj.chapters[meta.chapterIndex].subchapters[meta.subIndex].id);
    if (allDone && meta.chapterIndex < subj.chapters.length - 1) {
      setToastMsg('🎉 Next Chapter Unlocked!');
      setShowConfetti(true);
      playDing();
      setTimeout(() => setShowConfetti(false), 1800);
      setTimeout(() => setToastMsg(null), 2200);
    }
  };

  const handleWatch = (id: string) => {
    const meta = findSubMeta(id);
    updateSub(id, 33, (maxXp, prev) => Math.max(0, Math.floor(maxXp * 0.3) - prev));
    if (meta) storeLastActive({ subjectId: meta.subjectId, chapterIndex: meta.chapterIndex, subIndex: meta.subIndex, title: meta.title });
  };
  const handlePractice = (id: string) => {
    const meta = findSubMeta(id);
    updateSub(id, 66, (maxXp, prev) => Math.max(0, Math.floor(maxXp * 0.3) - prev));
    if (meta) storeLastActive({ subjectId: meta.subjectId, chapterIndex: meta.chapterIndex, subIndex: meta.subIndex, title: meta.title });
  };
  const handleQuiz = (id: string) => {
    const meta = findSubMeta(id);
    updateSub(id, 100, (maxXp, prev) => maxXp - prev, 'Completed');
    if (meta) {
      storeLastActive({ subjectId: meta.subjectId, chapterIndex: meta.chapterIndex, subIndex: meta.subIndex, title: meta.title });
      maybeShowUnlockAnimation(meta);
    }
  };

  return (
    <div data-editor-id="app/components/LearningScreen.tsx:22:5" className={`relative flex-1 p-4 md:p-6 space-y-6 overflow-y-auto bg-[var(--bg)] transition-[background-color,color] duration-200`}>
      {/* Optional Banner */}
      <motion.div
        className="bg-gradient-to-r from-[var(--primary)]/10 to-[var(--secondary)]/10 rounded-2xl p-4 border border-[var(--secondary)]/30 shadow-sm"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}>

        <p data-editor-id="app/components/LearningScreen.tsx:30:9" className="text-sm text-[var(--text)]/80">🎯 Earn XP by completing lessons and quizzes. Master all 5 subjects to level up!</p>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}>

        {!currentSubject &&
        <SubjectGrid subjects={computedSubjects} onSelect={(id) => setCurrentSubjectId(id)} />
        }
        {currentSubject &&
        <ChapterList
          subject={currentSubject}
          onBack={() => setCurrentSubjectId(null)}
          progressMap={progressMap}
          onWatch={handleWatch}
          onPractice={handlePractice}
          onQuiz={handleQuiz} />

        }
      </motion.div>

      {/* Floating LearnAI Button */}
      <motion.button
        className="fixed bottom-20 right-4 md:bottom-6 md:right-6 w-14 h-14 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-full shadow-lg flex items-center justify-center z-40"
        onClick={() => setActiveScreen('chat')}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
        aria-label="Open LearnAI assistant">

        <Icon icon="mdi:brain" className="text-white text-xl" />
      </motion.button>

      {/* Sound Toggle Pill */}
      <div className="fixed top-20 left-4 md:top-24 md:left-6 z-40">
        <button
          className={`px-3 py-2 rounded-xl border text-xs transition-colors ${soundEnabled ? 'bg-[var(--primary)]/10 text-[var(--primary)] border-[var(--primary)]/20' : 'bg-[var(--card)] text-[var(--muted)] border-[var(--border)]'}`}
          onClick={() => setSoundEnabled((v) => !v)}
          aria-label="Toggle unlock sound"
          aria-pressed={soundEnabled}>
          <span>{soundEnabled ? 'Sound: ON' : 'Sound: OFF'}</span>
        </button>
      </div>

      {/* Streak Badge */}
      <div data-editor-id="app/components/LearningScreen.tsx:213:7" className="fixed top-20 right-4 md:top-24 md:right-6 z-40">
        <div data-editor-id="app/components/LearningScreen.tsx:214:9" className="bg-[var(--card)] border border-[var(--border)] shadow-sm rounded-xl px-3 py-2 flex items-center gap-2 text-xs text-[var(--text)]">
          <Icon icon="mdi:fire" className="text-orange-500" />
          <span data-editor-id="app/components/LearningScreen.tsx:216:11">{streak} day streak</span>
        </div>
      </div>

      {/* Toast */}
      {toastMsg &&
      <motion.div className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -20, opacity: 0 }}>
          <div data-editor-id="app/components/LearningScreen.tsx:226:11" className="bg-[var(--card)] border border-[var(--border)] shadow-md rounded-xl px-4 py-2 text-sm text-[var(--text)]">{toastMsg}</div>
        </motion.div>
      }

      {/* Confetti */}
      {showConfetti &&
      <div data-editor-id="app/components/LearningScreen.tsx:232:9" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
          {Array.from({ length: 40 }).map((_, i) =>
        <motion.span
        // eslint-disable-next-line react/no-array-index-key
        key={i}
        className="absolute w-2 h-2 rounded-full"
        style={{
          left: `${i * 97 % 100}%`,
          top: '-10px',
          background: i % 3 === 0 ? 'var(--primary)' : i % 3 === 1 ? 'var(--secondary)' : 'var(--gold)'
        }}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 900, opacity: [1, 1, 0] }}
        transition={{ duration: 1.6 + i % 5 * 0.1, ease: 'easeOut' }} />

        )}
        </div>
      }
    </div>);

}