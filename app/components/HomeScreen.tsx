'use client';

import { Icon } from "@iconify/react";
import { motion, Variants } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { subjects as seedSubjects, type Subject } from "@/lib/learningData";

interface HomeScreenProps {
  setActiveScreen: (screen: string) => void;
}

const STORAGE_KEY = 'learnsphere_progress_v1';
const LAST_ACTIVE_KEY = 'learnsphere_last_active_v1';

export default function HomeScreen({ setActiveScreen }: HomeScreenProps) {
  const [userName] = useState("Alex");
  const [currentXP, setCurrentXP] = useState(1250);
  const [dailyStreak] = useState(7);
  const [currentRank, setCurrentRank] = useState("Silver");
  const [nextRankXP, setNextRankXP] = useState(1500);

  const [subjects] = useState<Subject[]>(seedSubjects);
  const [lastActive, setLastActive] = useState<{subjectId: string;chapterIndex: number;subIndex: number;title: string;} | null>(null);
  const [progressMap, setProgressMap] = useState<Record<string, {progress: number;earnedXp: number;}> | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setProgressMap(JSON.parse(raw));
      const la = window.localStorage.getItem(LAST_ACTIVE_KEY);
      if (la) setLastActive(JSON.parse(la));
    } catch {/* noop */}
  }, []);

  // Compute subject progress and XP from progressMap
  const lastActiveSubject = useMemo(() => subjects.find((s) => s.id === lastActive?.subjectId) || null, [subjects, lastActive]);

  const lastActiveProgress = useMemo(() => {
    if (!lastActiveSubject || !progressMap) return 0;
    const vals = lastActiveSubject.chapters.flatMap((ch) => ch.subchapters.map((sc) => progressMap[sc.id]?.progress ?? 0));
    if (vals.length === 0) return 0;
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  }, [lastActiveSubject, progressMap]);

  useEffect(() => {
    if (!progressMap) return;
    // Update XP and rank from earnedXp
    const totalXp = Object.values(progressMap).reduce((a, v) => a + (v.earnedXp ?? 0), 0);
    setCurrentXP(1250 + totalXp); // base + earned
    const rank = totalXp >= 2000 ? 'Platinum' : totalXp >= 1000 ? 'Gold' : totalXp >= 500 ? 'Silver' : 'Bronze';
    setCurrentRank(rank);
    setNextRankXP(rank === 'Platinum' ? 3000 : rank === 'Gold' ? 2000 : rank === 'Silver' ? 1000 : 500);
  }, [progressMap]);

  const progressPercentage = currentXP / nextRankXP * 100;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const getRankIcon = (rank: string) => {
    switch (rank) {
      case 'Gold':return 'mdi:crown';
      case 'Silver':return 'mdi:medal';
      case 'Bronze':return 'mdi:trophy-variant';
      case 'Platinum':return 'mdi:diamond-stone';
      default:return 'mdi:star';
    }
  };

  const getRankColor = (rank: string) => {
    switch (rank) {
      case 'Gold':return '#FFD700';
      case 'Silver':return '#C0C0C0';
      case 'Bronze':return '#CD7F32';
      case 'Platinum':return '#B0B7C3';
      default:return '#6B7280';
    }
  };

  return (
    <motion.div
      className="flex-1 p-4 md:p-6 space-y-6 overflow-y-auto bg-[var(--bg)] transition-[background-color,color] duration-200"
      variants={containerVariants}
      initial="hidden"
      animate="visible">

      {/* Welcome Header */}
      <motion.div variants={itemVariants}>
        <h1 data-editor-id="app/components/HomeScreen.tsx:75:9" className="text-2xl md:text-3xl font-semibold text-[var(--text)] mb-1">
          <span data-editor-id="app/components/HomeScreen.tsx:76:11">Welcome back, </span>
          <span data-editor-id="app/components/HomeScreen.tsx:77:11" className="text-[var(--primary)]">{userName}</span> 
          <span data-editor-id="app/components/HomeScreen.tsx:78:11" className="ml-2">👋</span>
        </h1>
        <p data-editor-id="app/components/HomeScreen.tsx:80:9" className="text-[var(--muted)]">Ready to continue your learning journey?</p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        variants={itemVariants}>

        {/* XP Progress */}
        <div data-editor-id="app/components/HomeScreen.tsx:89:9" className="bg-[var(--card)] rounded-2xl p-6 border border-[var(--border)] shadow-sm transition-colors">
          <div data-editor-id="app/components/HomeScreen.tsx:90:11" className="flex items-center justify-between mb-4">
            <div data-editor-id="app/components/HomeScreen.tsx:91:13">
              <h3 data-editor-id="app/components/HomeScreen.tsx:92:15" className="font-semibold text-[var(--text)]">Your Progress</h3>
              <p data-editor-id="app/components/HomeScreen.tsx:93:15" className="text-sm text-[var(--muted)]">{currentRank} Rank</p>
            </div>
            <div data-editor-id="app/components/HomeScreen.tsx:95:13"
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${getRankColor(currentRank)}20` }}>

              <Icon
                icon={getRankIcon(currentRank)}
                className="text-lg"
                style={{ color: getRankColor(currentRank) }} />

            </div>
          </div>
          
          <div data-editor-id="app/components/HomeScreen.tsx:107:11" className="space-y-2">
            <div data-editor-id="app/components/HomeScreen.tsx:108:13" className="flex justify-between text-sm">
              <span data-editor-id="app/components/HomeScreen.tsx:109:15" className="text-[var(--muted)]">{currentXP} XP</span>
              <span data-editor-id="app/components/HomeScreen.tsx:110:15" className="text-[var(--muted)]">{nextRankXP} XP</span>
            </div>
            <div data-editor-id="app/components/HomeScreen.tsx:112:13" className="w-full bg-[var(--track)] rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1, delay: 0.5 }} />

            </div>
            <p data-editor-id="app/components/HomeScreen.tsx:120:13" className="text-xs text-[var(--muted)]">
              {Math.max(0, Math.round(nextRankXP - currentXP))} XP to next rank
            </p>
          </div>
        </div>

        {/* Daily Streak */}
        <div data-editor-id="app/components/HomeScreen.tsx:127:9" className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-100">
          <div data-editor-id="app/components/HomeScreen.tsx:128:11" className="flex items-center justify-between mb-4">
            <div data-editor-id="app/components/HomeScreen.tsx:129:13">
              <h3 data-editor-id="app/components/HomeScreen.tsx:130:15" className="font-semibold text-[var(--text)]">Daily Streak</h3>
              <p data-editor-id="app/components/HomeScreen.tsx:131:15" className="text-sm text-[var(--muted)]">Keep it up!</p>
            </div>
            <div data-editor-id="app/components/HomeScreen.tsx:133:13" className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
              <Icon icon="mdi:fire" className="text-orange-500 text-lg" />
            </div>
          </div>
          
          <div data-editor-id="app/components/HomeScreen.tsx:138:11" className="flex items-baseline space-x-1">
            <span data-editor-id="app/components/HomeScreen.tsx:139:13" className="text-3xl font-bold text-orange-500">{dailyStreak}</span>
            <span data-editor-id="app/components/HomeScreen.tsx:140:13" className="text-sm text-[var(--muted)]">days</span>
          </div>
        </div>

        {/* This Week */}
        <div data-editor-id="app/components/HomeScreen.tsx:145:9" className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
          <div data-editor-id="app/components/HomeScreen.tsx:146:11" className="flex items-center justify-between mb-4">
            <div data-editor-id="app/components/HomeScreen.tsx:147:13">
              <h3 data-editor-id="app/components/HomeScreen.tsx:148:15" className="font-semibold text-[var(--text)]">This Week</h3>
              <p data-editor-id="app/components/HomeScreen.tsx:149:15" className="text-sm text-[var(--muted)]">Your activity</p>
            </div>
            <div data-editor-id="app/components/HomeScreen.tsx:151:13" className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <Icon icon="mdi:chart-line" className="text-[var(--secondary)] text-lg" />
            </div>
          </div>
          
          <div data-editor-id="app/components/HomeScreen.tsx:156:11" className="space-y-2">
            <div data-editor-id="app/components/HomeScreen.tsx:157:13" className="flex justify-between text-sm">
              <span data-editor-id="app/components/HomeScreen.tsx:158:15" className="text-[var(--muted)]">Lessons</span>
              <span data-editor-id="app/components/HomeScreen.tsx:159:15" className="font-semibold text-[var(--text)]">12</span>
            </div>
            <div data-editor-id="app/components/HomeScreen.tsx:161:13" className="flex justify-between text-sm">
              <span data-editor-id="app/components/HomeScreen.tsx:162:15" className="text-[var(--muted)]">Quizzes</span>
              <span data-editor-id="app/components/HomeScreen.tsx:163:15" className="font-semibold text-[var(--text)]">8</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        variants={itemVariants}>

        <motion.button
          className="bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white rounded-2xl p-6 text-left shadow-sm"
          onClick={() => setActiveScreen('learn')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}>

          <div data-editor-id="app/components/HomeScreen.tsx:180:11" className="flex items-center justify-between">
            <div data-editor-id="app/components/HomeScreen.tsx:181:13">
              <h3 data-editor-id="app/components/HomeScreen.tsx:182:15" className="font-semibold text-lg mb-1">Continue Learning</h3>
              <p data-editor-id="app/components/HomeScreen.tsx:183:15" className="text-white/90 text-sm">{lastActive?.title || 'Pick a subject to get started'}</p>
              {lastActiveSubject &&
              <div data-editor-id="app/components/HomeScreen.tsx:218:17" className="mt-2 w-56 max-w-full">
                  <div data-editor-id="app/components/HomeScreen.tsx:219:19" className="w-full bg-white/30 rounded-full h-2" aria-label="subject progress">
                    <motion.div className="bg-white h-2 rounded-full" initial={{ width: 0 }} animate={{ width: `${lastActiveProgress}%` }} transition={{ duration: 0.6 }} />
                  </div>
                  <div data-editor-id="app/components/HomeScreen.tsx:222:19" className="mt-1 text-xs text-white/80">{lastActiveSubject.name} • {lastActiveProgress}%</div>
                </div>
              }
            </div>
            <Icon icon="mdi:play-circle" className="text-2xl" />
          </div>
        </motion.button>

        <motion.button
          className="bg-[var(--card)] border-2 border-[var(--gold)] text-[var(--text)] rounded-2xl p-6 text-left"
          onClick={() => setActiveScreen('games')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}>

          <div data-editor-id="app/components/HomeScreen.tsx:195:11" className="flex items-center justify-between">
            <div data-editor-id="app/components/HomeScreen.tsx:196:13">
              <h3 data-editor-id="app/components/HomeScreen.tsx:197:15" className="font-semibold text-lg mb-1">Start Challenge</h3>
              <p data-editor-id="app/components/HomeScreen.tsx:198:15" className="text-[var(--muted)] text-sm">Earn bonus XP!</p>
            </div>
            <Icon icon="mdi:lightning-bolt" className="text-2xl" style={{ color: '#FFD700' }} />
          </div>
        </motion.button>
      </motion.div>

      {/* Leaderboard Preview */}
      <motion.div
        className="bg-[var(--card)] rounded-2xl p-6 border border-[var(--border)] shadow-sm transition-colors"
        variants={itemVariants}>

        <div data-editor-id="app/components/HomeScreen.tsx:210:9" className="flex items-center justify-between mb-4">
          <h3 data-editor-id="app/components/HomeScreen.tsx:211:11" className="font-semibold text-lg text-[var(--text)]">Top Learners</h3>
          <button data-editor-id="app/components/HomeScreen.tsx:212:11"
          className="text-[var(--primary)] text-sm font-medium hover:underline"
          onClick={() => setActiveScreen('leaderboard')}>

            View All
          </button>
        </div>
        
        <div data-editor-id="app/components/HomeScreen.tsx:220:9" className="space-y-3">
          {[{ name: "Sarah Chen", xp: 2890, rank: "Gold", avatar: "1" }, { name: "Mike Johnson", xp: 2340, rank: "Silver", avatar: "2" }, { name: "Emma Davis", xp: 2100, rank: "Silver", avatar: "3" }].map((user, index) =>
          <motion.div
            key={user.name}
            className="flex items-center space-x-4"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}>

              <div data-editor-id="app/components/HomeScreen.tsx:229:15" className="flex items-center space-x-3">
                <div data-editor-id="app/components/HomeScreen.tsx:230:17" className="relative">
                  <img data-editor-id="app/components/HomeScreen.tsx:231:19"
                src={`https://i.pravatar.cc/40?u=${user.avatar}`}
                alt={user.name}
                className="w-10 h-10 rounded-full" />

                  {index < 3 &&
                <div data-editor-id="app/components/HomeScreen.tsx:237:21" className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[var(--gold)] flex items-center justify-center">
                      <span data-editor-id="app/components/HomeScreen.tsx:238:23" className="text-xs font-bold text-white">{index + 1}</span>
                    </div>
                }
                </div>
                <div data-editor-id="app/components/HomeScreen.tsx:242:17">
                  <p data-editor-id="app/components/HomeScreen.tsx:243:19" className="font-medium text-[var(--text)]">{user.name}</p>
                  <p data-editor-id="app/components/HomeScreen.tsx:244:19" className="text-sm text-[var(--muted)]">{user.rank}</p>
                </div>
              </div>
              
              <div data-editor-id="app/components/HomeScreen.tsx:248:15" className="ml-auto flex items-center space-x-2">
                <span data-editor-id="app/components/HomeScreen.tsx:249:17" className="font-bold" style={{ color: 'var(--primary)' }}>{user.xp.toLocaleString()}</span>
                <span data-editor-id="app/components/HomeScreen.tsx:250:17" className="text-sm text-[var(--muted)]">XP</span>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>);

}