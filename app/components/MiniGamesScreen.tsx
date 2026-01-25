'use client';

import { Icon } from '@iconify/react';
import { motion, Variants } from 'framer-motion';
import { useState } from 'react';

interface MiniGamesScreenProps {
  setActiveScreen: (screen: string) => void;
}

const GAMES = [
{ id: 'code-runner', title: 'Code Runner', icon: 'mdi:run-fast', difficulty: 'Easy', xpReward: 50, timeLimit: '5 min', color: 'from-green-400 to-emerald-500', bgColor: 'from-green-50 to-emerald-50', description: 'Fix bugs in code snippets before time runs out!', players: 1250 },
{ id: 'logic-builder', title: 'Logic Builder', icon: 'mdi:puzzle', difficulty: 'Medium', xpReward: 75, timeLimit: '10 min', color: 'from-blue-400 to-cyan-500', bgColor: 'from-blue-50 to-cyan-50', description: 'Solve programming puzzles using logical thinking', players: 890 },
{ id: 'code-completion', title: 'Code Completion', icon: 'mdi:lightbulb', difficulty: 'Hard', xpReward: 100, timeLimit: '15 min', color: 'from-teal-400 to-cyan-500', bgColor: 'from-teal-50 to-cyan-50', description: 'Complete missing code lines to make programs work', players: 567 },
{ id: 'algorithm-race', title: 'Algorithm Race', icon: 'mdi:flag-checkered', difficulty: 'Medium', xpReward: 90, timeLimit: '8 min', color: 'from-[#00C853] to-[#40C4FF]', bgColor: 'from-green-50 to-sky-50', description: 'Beat the clock choosing the fastest algorithm for each problem', players: 1320 },
{ id: 'memory-master', title: 'Memory Master', icon: 'mdi:brain', difficulty: 'Easy', xpReward: 60, timeLimit: '6 min', color: 'from-emerald-400 to-green-500', bgColor: 'from-emerald-50 to-green-50', description: 'Match code snippets and outputs to train your memory', players: 980 },
{ id: 'syntax-ninja', title: 'Syntax Ninja', icon: 'mdi:ninja', difficulty: 'Hard', xpReward: 110, timeLimit: '12 min', color: 'from-blue-400 to-sky-500', bgColor: 'from-blue-50 to-sky-50', description: 'Slice through syntax errors across C, C++, and Python', players: 745 },
{ id: 'debug-dash', title: 'Debug Dash', icon: 'mdi:bug', difficulty: 'Medium', xpReward: 85, timeLimit: '9 min', color: 'from-cyan-400 to-blue-500', bgColor: 'from-cyan-50 to-blue-50', description: 'Find and fix hidden bugs with minimal hints', players: 1110 },
{ id: 'pattern-hunter', title: 'Pattern Hunter', icon: 'mdi:regex', difficulty: 'Medium', xpReward: 80, timeLimit: '10 min', color: 'from-emerald-400 to-teal-500', bgColor: 'from-emerald-50 to-teal-50', description: 'Identify algorithmic patterns from problem statements', players: 860 }] as
const;

const SUBJECTS = [
{ id: 'c', name: 'C', icon: 'mdi:language-c' },
{ id: 'cpp', name: 'C++', icon: 'devicon:cplusplus' },
{ id: 'python', name: 'Python', icon: 'akar-icons:python-fill' },
{ id: 'dsa', name: 'DSA', icon: 'hugeicons:algorithm' },
{ id: 'oop', name: 'OOP', icon: 'ic:baseline-class' }] as
const;

const ACHIEVEMENTS = [
{ title: 'Speed Demon', description: 'Complete 5 Code Runner games', progress: 3, total: 5, icon: 'mdi:lightning-bolt' },
{ title: 'Logic Master', description: 'Solve 10 Logic Builder puzzles', progress: 7, total: 10, icon: 'mdi:brain' },
{ title: 'Code Ninja', description: 'Perfect score in Code Completion', progress: 8, total: 10, icon: 'mdi:ninja' }] as
const;

export default function MiniGamesScreen({ setActiveScreen }: MiniGamesScreenProps) {
  const [selectedGame, setSelectedGame] = useState<typeof GAMES[number] | null>(null);
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [showGameModal, setShowGameModal] = useState(false);
  const [chosenSubject, setChosenSubject] = useState<typeof SUBJECTS[number] | null>(null);
  const [xpPopup, setXpPopup] = useState<{show: boolean;amount: number;}>({ show: false, amount: 0 });

  const containerVariants: Variants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants: Variants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } } };

  const getDifficultyColor = (d: string) => d === 'Easy' ? 'text-green-600 bg-green-100' : d === 'Hard' ? 'text-rose-600 bg-rose-100' : 'text-blue-600 bg-blue-100';

  const handleStartClick = (gameId: string) => {
    const g = GAMES.find((gg) => gg.id === gameId) || null;
    setSelectedGame(g);
    setShowSubjectModal(true);
  };

  return (
    <motion.div className="flex-1 p-4 md:p-6 space-y-6 overflow-y-auto bg-[var(--bg)]" variants={containerVariants} initial="hidden" animate="visible">
      <motion.div variants={itemVariants}>
        <div data-editor-id="app/components/MiniGamesScreen.tsx:57:9" className="flex items-center space-x-3 mb-2">
          <button data-editor-id="app/components/MiniGamesScreen.tsx:58:11" onClick={() => setActiveScreen('home')} className="p-2 hover:bg-[var(--bg)] rounded-full transition-colors md:hidden" aria-label="Back to home">
            <Icon icon="mdi:arrow-left" className="text-xl text-[var(--muted)]" />
          </button>
          <div data-editor-id="app/components/MiniGamesScreen.tsx:61:11">
            <h1 data-editor-id="app/components/MiniGamesScreen.tsx:62:13" className="text-2xl md:text-3xl font-semibold text-[var(--text)]">Mini-Games</h1>
            <p data-editor-id="app/components/MiniGamesScreen.tsx:63:13" className="text-[var(--muted)]">Level up your coding skills through play!</p>
          </div>
        </div>
      </motion.div>

      <motion.div className="bg-gradient-to-r from-[var(--gold)]/20 to-orange-100 rounded-2xl p-6 border border-[var(--gold)]/30" variants={itemVariants}>
        <div data-editor-id="app/components/MiniGamesScreen.tsx:69:9" className="flex items-center justify-between">
          <div data-editor-id="app/components/MiniGamesScreen.tsx:70:11">
            <div data-editor-id="app/components/MiniGamesScreen.tsx:71:13" className="flex items-center space-x-2 mb-2">
              <Icon icon="mdi:trophy" className="text-[var(--gold)] text-xl" />
              <h3 data-editor-id="app/components/MiniGamesScreen.tsx:73:15" className="font-semibold text-[var(--text)]">Daily Challenge</h3>
            </div>
            <p data-editor-id="app/components/MiniGamesScreen.tsx:75:13" className="text-[var(--text)]/80 mb-3">Complete today&apos;s special challenge for bonus XP!</p>
            <div data-editor-id="app/components/MiniGamesScreen.tsx:76:13" className="flex items-center space-x-4 text-sm text-[var(--muted)]">
              <span data-editor-id="app/components/MiniGamesScreen.tsx:77:15">Reward: <strong data-editor-id="app/components/MiniGamesScreen.tsx:77:29" className="text-[var(--gold)]">200 XP</strong></span>
              <span data-editor-id="app/components/MiniGamesScreen.tsx:78:15">Time left: <strong data-editor-id="app/components/MiniGamesScreen.tsx:78:32">18:42:15</strong></span>
            </div>
          </div>
          <motion.button className="bg-gradient-to-r from-[var(--gold)] to-orange-400 text-white px-6 py-3 rounded-xl font-medium" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            Start Challenge
          </motion.button>
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <h2 data-editor-id="app/components/MiniGamesScreen.tsx:88:9" className="text-xl font-semibold text-[var(--text)] mb-4">Choose Your Game</h2>
        <div data-editor-id="app/components/MiniGamesScreen.tsx:89:9" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GAMES.map((game) =>
          <motion.div key={game.id} className={`bg-gradient-to-br ${game.bgColor} rounded-2xl p-6 border border-[var(--border)]`} variants={itemVariants} whileHover={{ scale: 1.02 }}>
              <div data-editor-id="app/components/MiniGamesScreen.tsx:92:15" className="flex items-center justify-between mb-4">
                <div data-editor-id="app/components/MiniGamesScreen.tsx:93:17" className={`w-12 h-12 bg-gradient-to-r ${game.color} rounded-xl flex items-center justify-center`}>
                  <Icon icon={game.icon} className="text-white text-xl" />
                </div>
                <span data-editor-id="app/components/MiniGamesScreen.tsx:96:17" className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(game.difficulty)}`}>{game.difficulty}</span>
              </div>
              <h3 data-editor-id="app/components/MiniGamesScreen.tsx:98:15" className="font-semibold text-lg text-[var(--text)] mb-2">{game.title}</h3>
              <p data-editor-id="app/components/MiniGamesScreen.tsx:99:15" className="text-[var(--muted)] text-sm mb-4">{game.description}</p>
              <div data-editor-id="app/components/MiniGamesScreen.tsx:100:15" className="space-y-3 text-sm">
                <div data-editor-id="app/components/MiniGamesScreen.tsx:101:17" className="flex items-center justify-between"><span data-editor-id="app/components/MiniGamesScreen.tsx:101:68" className="text-[var(--muted)]">XP Reward:</span><span data-editor-id="app/components/MiniGamesScreen.tsx:101:117" className="font-bold text-[var(--primary)]">+{game.xpReward} XP</span></div>
                <div data-editor-id="app/components/MiniGamesScreen.tsx:102:17" className="flex items-center justify-between"><span data-editor-id="app/components/MiniGamesScreen.tsx:102:68" className="text-[var(--muted)]">Time Limit:</span><span data-editor-id="app/components/MiniGamesScreen.tsx:102:118" className="font-medium text-[var(--text)]">{game.timeLimit}</span></div>
                <div data-editor-id="app/components/MiniGamesScreen.tsx:103:17" className="flex items-center justify-between"><span data-editor-id="app/components/MiniGamesScreen.tsx:103:68" className="text-[var(--muted)]">Players:</span><span data-editor-id="app/components/MiniGamesScreen.tsx:103:115" className="font-medium text-[var(--text)]">{game.players.toLocaleString()}</span></div>
              </div>
              <motion.button className={`w-full mt-4 bg-gradient-to-r ${game.color} text-white py-3 rounded-xl font-medium`} onClick={() => handleStartClick(game.id)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                Start Game
              </motion.button>
            </motion.div>
          )}
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <h2 data-editor-id="app/components/MiniGamesScreen.tsx:114:9" className="text-xl font-semibold text-[var(--text)] mb-4">Achievements</h2>
        <div data-editor-id="app/components/MiniGamesScreen.tsx:115:9" className="bg-[var(--card)] rounded-2xl p-6 border border-[var(--border)] shadow-sm">
          <div data-editor-id="app/components/MiniGamesScreen.tsx:116:11" className="space-y-4">
            {ACHIEVEMENTS.map((a, index) =>
            <motion.div key={a.title} className="flex items-center space-x-4" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                <div data-editor-id="app/components/MiniGamesScreen.tsx:119:17" className="w-10 h-10 bg-gradient-to-r from-[var(--gold)] to-orange-400 rounded-full flex items-center justify-center">
                  <Icon icon={a.icon} className="text-white text-lg" />
                </div>
                <div data-editor-id="app/components/MiniGamesScreen.tsx:122:17" className="flex-1">
                  <div data-editor-id="app/components/MiniGamesScreen.tsx:123:19" className="flex items-center justify-between mb-1">
                    <h4 data-editor-id="app/components/MiniGamesScreen.tsx:124:21" className="font-medium text-[var(--text)]">{a.title}</h4>
                    <span data-editor-id="app/components/MiniGamesScreen.tsx:125:21" className="text-sm text-[var(--muted)]">{a.progress}/{a.total}</span>
                  </div>
                  <p data-editor-id="app/components/MiniGamesScreen.tsx:127:19" className="text-sm text-[var(--muted)] mb-2">{a.description}</p>
                  <div data-editor-id="app/components/MiniGamesScreen.tsx:128:19" className="w-full bg-[var(--track)] rounded-full h-2">
                    <motion.div className="bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] h-2 rounded-full" initial={{ width: 0 }} animate={{ width: `${a.progress / a.total * 100}%` }} transition={{ duration: 1, delay: index * 0.2 }} />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Subject Selection */}
      {showSubjectModal && selectedGame &&
      <motion.div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setShowSubjectModal(false)}>
          <motion.div className="bg-[var(--card)] rounded-2xl p-6 max-w-md w-full border border-[var(--border)]" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()}>
            <h3 data-editor-id="app/components/MiniGamesScreen.tsx:142:13" className="text-lg font-semibold text-[var(--text)] mb-3">Select Subject</h3>
            <div data-editor-id="app/components/MiniGamesScreen.tsx:143:13" className="grid grid-cols-2 gap-3">
              {SUBJECTS.map((s) =>
            <button data-editor-id="app/components/MiniGamesScreen.tsx:145:17" key={s.id} className="flex items-center gap-2 p-3 rounded-xl border border-[var(--border)] hover:bg-[var(--bg)]" onClick={() => {setChosenSubject(s);setShowSubjectModal(false);setShowGameModal(true);}}>
                  <Icon icon={s.icon} className="text-[var(--primary)] text-xl" />
                  <span data-editor-id="app/components/MiniGamesScreen.tsx:147:19" className="text-sm text-[var(--text)]">{s.name}</span>
                </button>
            )}
            </div>
          </motion.div>
        </motion.div>
      }

      {/* Game Modal */}
      {showGameModal && selectedGame &&
      <motion.div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setShowGameModal(false)}>
          <motion.div className="bg-[var(--card)] rounded-2xl p-6 max-w-md w-full border border-[var(--border)]" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()}>
            <div data-editor-id="app/components/MiniGamesScreen.tsx:159:13" className="text-center mb-6">
              <div data-editor-id="app/components/MiniGamesScreen.tsx:160:15" className={`w-16 h-16 bg-gradient-to-r ${selectedGame.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <Icon icon={selectedGame.icon} className="text-white text-2xl" />
              </div>
              <h3 data-editor-id="app/components/MiniGamesScreen.tsx:163:15" className="font-semibold text-xl text-[var(--text)] mb-2">{selectedGame.title}</h3>
              <p data-editor-id="app/components/MiniGamesScreen.tsx:164:15" className="text-[var(--muted)]">{selectedGame.description}</p>
              {chosenSubject && <p data-editor-id="app/components/MiniGamesScreen.tsx:165:33" className="mt-2 text-sm text-[var(--text)]">Subject: <strong data-editor-id="app/components/MiniGamesScreen.tsx:165:84">{chosenSubject.name}</strong> • Content adapted</p>}
            </div>
            <div data-editor-id="app/components/MiniGamesScreen.tsx:167:13" className="bg-[var(--bg)] rounded-xl p-4 mb-6 grid grid-cols-2 gap-4 text-center border border-[var(--border)]">
              <div data-editor-id="app/components/MiniGamesScreen.tsx:168:15">
                <p data-editor-id="app/components/MiniGamesScreen.tsx:169:17" className="text-sm text-[var(--muted)]">XP Reward</p>
                <p data-editor-id="app/components/MiniGamesScreen.tsx:170:17" className="font-bold text-[var(--primary)]">+{selectedGame.xpReward}</p>
              </div>
              <div data-editor-id="app/components/MiniGamesScreen.tsx:172:15">
                <p data-editor-id="app/components/MiniGamesScreen.tsx:173:17" className="text-sm text-[var(--muted)]">Time Limit</p>
                <p data-editor-id="app/components/MiniGamesScreen.tsx:174:17" className="font-bold text-[var(--text)]">{selectedGame.timeLimit}</p>
              </div>
            </div>
            <div data-editor-id="app/components/MiniGamesScreen.tsx:177:13" className="flex space-x-3">
              <button data-editor-id="app/components/MiniGamesScreen.tsx:178:15" className={`flex-1 bg-gradient-to-r ${selectedGame.color} text-white py-3 rounded-xl font-medium`} onClick={() => {setShowGameModal(false);setTimeout(() => setXpPopup({ show: true, amount: selectedGame.xpReward }), 400);}}>
                Start Playing
              </button>
              <button data-editor-id="app/components/MiniGamesScreen.tsx:181:15" className="flex-1 bg-[var(--bg)] text-[var(--text)] border border-[var(--border)] py-3 rounded-xl font-medium" onClick={() => setShowGameModal(false)}>
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      }

      {/* XP popup */}
      {xpPopup.show &&
      <motion.div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[var(--card)] border border-[var(--border)] shadow-lg rounded-xl px-4 py-2 z-50" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} onAnimationComplete={() => setTimeout(() => setXpPopup({ show: false, amount: 0 }), 1800)}>
          <div data-editor-id="app/components/MiniGamesScreen.tsx:192:11" className="flex items-center gap-2 text-sm text-[var(--text)]">
            <Icon icon="mdi:star" className="text-[var(--gold)]" />
            <span data-editor-id="app/components/MiniGamesScreen.tsx:194:13">XP earned +{xpPopup.amount}</span>
          </div>
        </motion.div>
      }
    </motion.div>);

}