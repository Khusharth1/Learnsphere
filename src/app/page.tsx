"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "@/components/Navigation";
import DashboardHeader from "@/components/DashboardHeader";
import QuickActions from "@/components/QuickActions";
import LeaderboardPreview from "@/components/LeaderboardPreview";
import LearningScreen from "@/components/LearningScreen";
import AIChat from "@/components/AIChat";
import MiniGames from "@/components/MiniGames";
import Leaderboard from "@/components/Leaderboard";
import Profile from "@/components/Profile";

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 }
};

const pageTransition = {
  type: "tween",
  ease: "easeInOut",
  duration: 0.3
};

export default function Home() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [showAIChat, setShowAIChat] = useState(false);

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    if (section === "ai-chat") {
      setShowAIChat(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-green-50/30 dark:from-[#0A0A0A] dark:via-[#0A0A0A] dark:to-[#0A0A0A] pb-20 md:pb-8 md:pt-20 transition-colors duration-300">
      <Navigation activeSection={activeSection} onNavigate={handleNavigate} />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {/* Dashboard */}
          {activeSection === "dashboard" && (
            <motion.div
              key="dashboard"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={pageTransition}
              className="space-y-8"
            >
              <DashboardHeader
                userName="John"
                currentXP={8750}
                nextLevelXP={10000}
                rank="Algorithm Apprentice"
                dailyStreak={15}
              />
              <QuickActions onNavigate={handleNavigate} />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LeaderboardPreview />
                <div className="space-y-4">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-6 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl border-2 border-[#9C27B0]/20 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                  >
                    <h3 className="text-xl font-bold mb-2">💡 Daily Challenge</h3>
                    <p className="text-muted-foreground mb-4">
                      Complete "Binary Search Trees" lesson to earn bonus 500 XP!
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Expires in 8h 32m</span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.12 }}
                        className="px-4 py-2 gradient-purple rounded-lg text-white font-semibold shadow-md hover:shadow-lg"
                      >
                        Start Now →
                      </motion.button>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-6 bg-gradient-to-br from-green-100 to-teal-100 dark:from-green-900/20 dark:to-teal-900/20 rounded-2xl border-2 border-[#00C853]/20 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <h3 className="text-xl font-bold mb-2">🎯 Weekly Goal</h3>
                    <p className="text-muted-foreground mb-4">
                      Complete 5 more lessons this week
                    </p>
                    <div className="w-full bg-white dark:bg-[#2A2A2A] rounded-full h-3 mb-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "60%" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="gradient-fresh h-3 rounded-full"
                      />
                    </div>
                    <span className="text-sm font-semibold text-[#00C853]">3/5 Complete</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Learning Screen */}
          {activeSection === "learn" && (
            <motion.div
              key="learn"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={pageTransition}
            >
              <LearningScreen onOpenChat={() => setShowAIChat(true)} />
            </motion.div>
          )}

          {/* Mini Games */}
          {activeSection === "mini-games" && (
            <motion.div
              key="mini-games"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={pageTransition}
            >
              <MiniGames />
            </motion.div>
          )}

          {/* Leaderboard */}
          {activeSection === "leaderboard" && (
            <motion.div
              key="leaderboard"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={pageTransition}
            >
              <Leaderboard />
            </motion.div>
          )}

          {/* Profile */}
          {activeSection === "profile" && (
            <motion.div
              key="profile"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={pageTransition}
            >
              <Profile />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* AI Chat Modal */}
      <AnimatePresence>
        {showAIChat && <AIChat onClose={() => setShowAIChat(false)} />}
      </AnimatePresence>
    </div>
  );
}