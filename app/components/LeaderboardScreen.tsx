'use client';

import { Icon } from "@iconify/react";
import { motion, Variants } from "framer-motion";
import { useState } from "react";

interface LeaderboardScreenProps {
  setActiveScreen: (screen: string) => void;
}

interface User {
  id: string;
  name: string;
  xp: number;
  rank: string;
  avatar: string;
  streak: number;
  badges: number;
}

const generateUsers = (): User[] => [
{ id: '1', name: 'Sarah Chen', xp: 4250, rank: 'Platinum', avatar: '1', streak: 25, badges: 12 },
{ id: '2', name: 'Mike Johnson', xp: 3890, rank: 'Gold', avatar: '2', streak: 18, badges: 10 },
{ id: '3', name: 'Emma Davis', xp: 3650, rank: 'Gold', avatar: '3', streak: 22, badges: 9 },
{ id: '4', name: 'Alex Kumar', xp: 3200, rank: 'Gold', avatar: '4', streak: 15, badges: 8 }, // Current user
{ id: '5', name: 'Lisa Wang', xp: 2980, rank: 'Silver', avatar: '5', streak: 12, badges: 7 },
{ id: '6', name: 'David Park', xp: 2750, rank: 'Silver', avatar: '6', streak: 9, badges: 6 },
{ id: '7', name: 'Maria Lopez', xp: 2500, rank: 'Silver', avatar: '7', streak: 14, badges: 5 },
{ id: '8', name: 'James Wilson', xp: 2350, rank: 'Silver', avatar: '8', streak: 7, badges: 5 },
{ id: '9', name: 'Anna Kim', xp: 2100, rank: 'Bronze', avatar: '9', streak: 11, badges: 4 },
{ id: '10', name: 'Chris Brown', xp: 1950, rank: 'Bronze', avatar: '10', streak: 6, badges: 4 },
{ id: '11', name: 'Sophie Turner', xp: 1800, rank: 'Bronze', avatar: '11', streak: 8, badges: 3 },
{ id: '12', name: 'Ryan Garcia', xp: 1650, rank: 'Bronze', avatar: '12', streak: 5, badges: 3 },
{ id: '13', name: 'Maya Patel', xp: 1500, rank: 'Bronze', avatar: '13', streak: 10, badges: 2 },
{ id: '14', name: 'Tom Anderson', xp: 1350, rank: 'Bronze', avatar: '14', streak: 4, badges: 2 },
{ id: '15', name: 'Zoe Miller', xp: 1200, rank: 'Bronze', avatar: '15', streak: 7, badges: 2 }];


export default function LeaderboardScreen({ setActiveScreen }: LeaderboardScreenProps) {
  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly' | 'all-time'>('weekly');
  const [users] = useState<User[]>(generateUsers());
  const currentUserId = '4'; // Alex Kumar

  const tabs = [
  { id: 'weekly', label: 'Weekly', icon: 'mdi:calendar-week' },
  { id: 'monthly', label: 'Monthly', icon: 'mdi:calendar-month' },
  { id: 'all-time', label: 'All-Time', icon: 'mdi:trophy' }] as
  const;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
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
      case 'Platinum':return 'mdi:diamond';
      case 'Gold':return 'mdi:crown';
      case 'Silver':return 'mdi:medal';
      case 'Bronze':return 'mdi:trophy-variant';
      default:return 'mdi:star';
    }
  };

  const getRankColor = (rank: string) => {
    switch (rank) {
      case 'Platinum':return '#E5E7EB';
      case 'Gold':return '#FFD700';
      case 'Silver':return '#C0C0C0';
      case 'Bronze':return '#CD7F32';
      default:return '#6B7280';
    }
  };

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:return '👑';
      case 2:return '🥈';
      case 3:return '🥉';
      default:return null;
    }
  };

  return (
    <motion.div
      className="flex-1 flex flex-col overflow-hidden bg-[var(--bg)]"
      variants={containerVariants}
      initial="hidden"
      animate="visible">

      {/* Header */}
      <div data-editor-id="app/components/LeaderboardScreen.tsx:109:7" className="p-4 md:p-6 bg-[var(--card)] border-b border-[var(--border)]">
        <motion.div variants={itemVariants}>
          <div data-editor-id="app/components/LeaderboardScreen.tsx:111:11" className="flex items-center space-x-3 mb-4">
            <button data-editor-id="app/components/LeaderboardScreen.tsx:112:13"
            onClick={() => setActiveScreen('home')}
            className="p-2 hover:bg-[var(--bg)] rounded-full transition-colors md:hidden">

              <Icon icon="mdi:arrow-left" className="text-xl text-[var(--muted)]" />
            </button>
            <div data-editor-id="app/components/LeaderboardScreen.tsx:118:13">
              <h1 data-editor-id="app/components/LeaderboardScreen.tsx:119:15" className="text-2xl md:text-3xl font-semibold text-[var(--text)]">Leaderboard</h1>
              <p data-editor-id="app/components/LeaderboardScreen.tsx:120:15" className="text-[var(--muted)]">See how you rank against other learners</p>
            </div>
          </div>

          {/* Tabs */}
          <div data-editor-id="app/components/LeaderboardScreen.tsx:125:11" className="flex space-x-1 bg-[var(--bg)] rounded-xl p-1 border border-[var(--border)]">
            {tabs.map((tab) =>
            <motion.button
              key={tab.id}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg font-medium text-sm transition-all ${
              activeTab === tab.id ?
              'bg-[var(--card)] text-[var(--text)] shadow-sm' :
              'text-[var(--muted)] hover:text-[var(--text)]'}`
              }
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}>

                <Icon icon={tab.icon} className="text-lg" />
                <span data-editor-id="app/components/LeaderboardScreen.tsx:139:17">{tab.label}</span>
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>

      {/* Current User Position */}
      <div data-editor-id="app/components/LeaderboardScreen.tsx:147:7" className="p-4 md:px-6 bg-gradient-to-r from-[var(--primary)]/10 to-[var(--secondary)]/10">
        <motion.div
          className="bg-[var(--card)] rounded-xl p-4 border border-[var(--border)]"
          variants={itemVariants}>

          <div data-editor-id="app/components/LeaderboardScreen.tsx:152:11" className="flex items-center space-x-4">
            <div data-editor-id="app/components/LeaderboardScreen.tsx:153:13" className="relative">
              <img data-editor-id="app/components/LeaderboardScreen.tsx:154:15"
              src={`https://i.pravatar.cc/50?u=${currentUserId}`}
              alt="Your avatar"
              className="w-12 h-12 rounded-full border-2 border-[var(--primary)]" />

              <div data-editor-id="app/components/LeaderboardScreen.tsx:159:15" className="absolute -bottom-1 -right-1 w-5 h-5 bg-[var(--primary)] rounded-full flex items-center justify-center">
                <span data-editor-id="app/components/LeaderboardScreen.tsx:160:17" className="text-xs font-bold text-white">4</span>
              </div>
            </div>
            
            <div data-editor-id="app/components/LeaderboardScreen.tsx:164:13" className="flex-1">
              <div data-editor-id="app/components/LeaderboardScreen.tsx:165:15" className="flex items-center space-x-2">
                <h3 data-editor-id="app/components/LeaderboardScreen.tsx:166:17" className="font-semibold text-[var(--text)]">Your Position</h3>
                <div data-editor-id="app/components/LeaderboardScreen.tsx:167:17"
                className="px-2 py-1 rounded-full flex items-center space-x-1"
                style={{ backgroundColor: `${getRankColor('Gold')}20` }}>

                  <Icon
                    icon={getRankIcon('Gold')}
                    className="text-sm"
                    style={{ color: getRankColor('Gold') }} />

                  <span data-editor-id="app/components/LeaderboardScreen.tsx:176:19" className="text-xs font-medium" style={{ color: getRankColor('Gold') }}>Gold</span>
                </div>
              </div>
              <p data-editor-id="app/components/LeaderboardScreen.tsx:179:15" className="text-sm text-[var(--muted)]">Alex Kumar • 3,200 XP</p>
            </div>

            <div data-editor-id="app/components/LeaderboardScreen.tsx:182:13" className="text-right">
              <p data-editor-id="app/components/LeaderboardScreen.tsx:183:15" className="text-sm text-[var(--muted)]">Rank</p>
              <p data-editor-id="app/components/LeaderboardScreen.tsx:184:15" className="text-xl font-bold" style={{ color: 'var(--primary)' }}>#4</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Leaderboard */}
      <div data-editor-id="app/components/LeaderboardScreen.tsx:191:7" className="flex-1 overflow-y-auto p-4 md:px-6">
        <motion.div className="space-y-3" variants={containerVariants}>
          {users.slice(0, 15).map((user, index) => {
            const position = index + 1;
            const isCurrentUser = user.id === currentUserId;
            const positionIcon = getPositionIcon(position);

            return (
              <motion.div
                key={user.id}
                className={`rounded-xl p-4 border transition-all ${
                isCurrentUser ?
                'border-[var(--primary)] bg-[var(--primary)]/5' :
                'bg-[var(--card)] border-[var(--border)] hover:border-[var(--text)]/20'}`
                }
                variants={itemVariants}
                whileHover={{ scale: isCurrentUser ? 1 : 1.01 }}>

                <div data-editor-id="app/components/LeaderboardScreen.tsx:209:17" className="flex items-center space-x-4">
                  {/* Position */}
                  <div data-editor-id="app/components/LeaderboardScreen.tsx:211:19" className="flex items-center justify-center w-8 h-8">
                    {positionIcon ?
                    <span data-editor-id="app/components/LeaderboardScreen.tsx:213:23" className="text-xl">{positionIcon}</span> :

                    <span data-editor-id="app/components/LeaderboardScreen.tsx:215:23" className={`text-lg font-bold ${isCurrentUser ? 'text-[var(--primary)]' : 'text-[var(--muted)]'}`}>
                        #{position}
                      </span>
                    }
                  </div>

                  {/* Avatar */}
                  <div data-editor-id="app/components/LeaderboardScreen.tsx:222:19" className="relative">
                    <img data-editor-id="app/components/LeaderboardScreen.tsx:223:21"
                    src={`https://i.pravatar.cc/40?u=${user.avatar}`}
                    alt={user.name}
                    className={`w-10 h-10 rounded-full ${isCurrentUser ? 'border-2 border-[var(--primary)]' : ''}`} />

                  </div>

                  {/* User Info */}
                  <div data-editor-id="app/components/LeaderboardScreen.tsx:231:19" className="flex-1">
                    <div data-editor-id="app/components/LeaderboardScreen.tsx:232:21" className="flex items-center space-x-2">
                      <h4 data-editor-id="app/components/LeaderboardScreen.tsx:233:23" className={`font-medium ${isCurrentUser ? 'text-[var(--primary)]' : 'text-[var(--text)]'}`}>
                        {user.name}
                        {isCurrentUser && <span data-editor-id="app/components/LeaderboardScreen.tsx:235:43" className="text-[var(--muted)] font-normal"> (You)</span>}
                      </h4>
                      <div data-editor-id="app/components/LeaderboardScreen.tsx:237:23"
                      className="px-2 py-1 rounded-full flex items-center space-x-1"
                      style={{ backgroundColor: `${getRankColor(user.rank)}20` }}>

                        <Icon
                          icon={getRankIcon(user.rank)}
                          className="text-xs"
                          style={{ color: getRankColor(user.rank) }} />

                        <span data-editor-id="app/components/LeaderboardScreen.tsx:246:25" className="text-xs font-medium" style={{ color: getRankColor(user.rank) }}>
                          {user.rank}
                        </span>
                      </div>
                    </div>
                    
                    <div data-editor-id="app/components/LeaderboardScreen.tsx:252:21" className="flex items-center space-x-4 mt-1">
                      <div data-editor-id="app/components/LeaderboardScreen.tsx:253:23" className="flex items-center space-x-1 text-sm text-[var(--muted)]">
                        <Icon icon="mdi:fire" className="text-orange-500" />
                        <span data-editor-id="app/components/LeaderboardScreen.tsx:255:25">{user.streak} streak</span>
                      </div>
                      <div data-editor-id="app/components/LeaderboardScreen.tsx:257:23" className="flex items-center space-x-1 text-sm text-[var(--muted)]">
                        <Icon icon="mdi:trophy" className="text-[var(--gold)]" />
                        <span data-editor-id="app/components/LeaderboardScreen.tsx:259:25">{user.badges} badges</span>
                      </div>
                    </div>
                  </div>

                  {/* XP */}
                  <div data-editor-id="app/components/LeaderboardScreen.tsx:265:19" className="text-right">
                    <p data-editor-id="app/components/LeaderboardScreen.tsx:266:21" className={`font-bold text-lg ${isCurrentUser ? 'text-[var(--primary)]' : 'text-[var(--text)]'}`}>
                      {user.xp.toLocaleString()}
                    </p>
                    <p data-editor-id="app/components/LeaderboardScreen.tsx:269:21" className="text-sm text-[var(--muted)]">XP</p>
                  </div>
                </div>
              </motion.div>);

          })}
        </motion.div>
      </div>
    </motion.div>);

}