'use client';

import { useState } from "react";
import { motion, AnimatePresence, type Variants, type Transition } from "framer-motion";

// Components
import Navigation from "@/app/components/Navigation";
import DesktopSidebar from "@/app/components/DesktopSidebar";
import HomeScreen from "@/app/components/HomeScreen";
import LearningScreen from "@/app/components/LearningScreen";
import ChatScreen from "@/app/components/ChatScreen";
import MiniGamesScreen from "@/app/components/MiniGamesScreen";
import LeaderboardScreen from "@/app/components/LeaderboardScreen";
import ProfileScreen from "@/app/components/ProfileScreen";
import { useTheme } from "@/app/components/ThemeProvider";

export default function LearnSphere() {
  const [activeScreen, setActiveScreen] = useState<string>('home');
  useTheme();

  const renderScreen = () => {
    const screenProps = { setActiveScreen };

    switch (activeScreen) {
      case 'home':
        return <HomeScreen {...screenProps} />;
      case 'learn':
        return <LearningScreen {...screenProps} />;
      case 'chat':
        return <ChatScreen {...screenProps} />;
      case 'games':
        return <MiniGamesScreen {...screenProps} />;
      case 'leaderboard':
        return <LeaderboardScreen {...screenProps} />;
      case 'profile':
        return <ProfileScreen {...screenProps} />;
      default:
        return <HomeScreen {...screenProps} />;
    }
  };

  const pageVariants: Variants = {
    initial: { opacity: 0, x: 150, scale: 0.98 },
    in: { opacity: 1, x: 0, scale: 1 },
    out: { opacity: 0, x: -150, scale: 0.98 }
  };

  const pageTransition: Transition = { type: 'tween', ease: 'easeOut', duration: 0.3 };

  return (
    <div data-editor-id="app/page.tsx:73:5" className={`min-h-screen bg-[var(--bg)] transition-[background-color,color] duration-200`}>
      {/* Desktop Layout */}
      <div data-editor-id="app/page.tsx:75:7" className="flex h-screen overflow-hidden">
        {/* Desktop Sidebar */}
        <DesktopSidebar activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
        
        {/* Main Content */}
        <div data-editor-id="app/page.tsx:80:9" className="flex-1 flex flex-col md:ml-64">
          {/* Content Area */}
          <div data-editor-id="app/page.tsx:82:11" className="flex-1 relative overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeScreen}
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
                className="absolute inset-0 flex flex-col">

                {renderScreen()}
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Mobile Navigation - Bottom */}
          <Navigation activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
        </div>
      </div>

      {/* Loading Animation for Transitions */}
      <AnimatePresence>
        {activeScreen &&
        <motion.div
          className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] z-50"
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          animate={{ scaleX: 1 }}
          exit={{ scaleX: 0, transformOrigin: 'right' }}
          transition={{ duration: 0.3 }} />

        }
      </AnimatePresence>

      {/* Background Decorations */}
      <div data-editor-id="app/page.tsx:117:7" className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Floating Shapes */}
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-[var(--primary)]/10 to-transparent rounded-full blur-3xl"
          animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} />

        
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-[var(--secondary)]/10 to-transparent rounded-full blur-3xl"
          animate={{ x: [0, -80, 0], y: [0, 60, 0], scale: [1, 0.9, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }} />


        <motion.div
          className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-br from-[var(--gold)]/10 to-transparent rounded-full blur-3xl"
          animate={{ x: [0, -120, 0], y: [0, 100, 0], rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} />

      </div>
    </div>
  );
}