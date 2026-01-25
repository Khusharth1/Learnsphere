'use client';

import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { useTheme } from "@/app/components/ThemeProvider";

interface NavigationProps {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
}

const navItems = [
{ id: 'home', icon: 'mdi:home', label: 'Home' },
{ id: 'learn', icon: 'mdi:book-open', label: 'Learn' },
{ id: 'chat', icon: 'mdi:brain', label: 'AI Chat' },
{ id: 'games', icon: 'mdi:gamepad', label: 'Games' },
{ id: 'leaderboard', icon: 'material-symbols:trophy', label: 'Leaderboard' },
{ id: 'profile', icon: 'mdi:account', label: 'Profile' }];


export default function Navigation({ activeScreen, setActiveScreen }: NavigationProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <nav data-editor-id="app/components/Navigation.tsx:22:5" className="fixed bottom-0 left-0 right-0 bg-[var(--card)]/90 backdrop-blur-md border-t border-[var(--border)] z-50 md:hidden transition-colors duration-200">
      <div data-editor-id="app/components/Navigation.tsx:23:7" className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = activeScreen === item.id;
          return (
            <motion.button
              key={item.id}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
              isActive ?
              'text-[var(--primary)]' :
              'text-[var(--muted)]'}`
              }
              onClick={() => setActiveScreen(item.id)}
              whileTap={{ scale: 0.95 }}>

              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                  color: isActive ? 'var(--primary)' : 'var(--muted)'
                }}
                transition={{ type: "spring", stiffness: 300 }}>

                <Icon icon={item.icon} className="text-xl" />
              </motion.div>
              <span data-editor-id="app/components/Navigation.tsx:46:15" className="text-xs mt-1">{item.label}</span>
              {isActive &&
              <motion.div
                className="absolute -top-1 left-1/2 w-1 h-1 bg-[var(--primary)] rounded-full"
                layoutId="activeIndicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ x: '-50%' }} />

              }
            </motion.button>);

        })}

        {/* Theme Toggle */}
        <motion.button
          aria-label="Toggle theme"
          className="flex flex-col items-center py-2 px-3 rounded-lg text-[var(--muted)]"
          onClick={toggleTheme}
          whileTap={{ scale: 0.95 }}>
          <Icon icon={isDark ? 'mdi:weather-sunny' : 'mdi:weather-night'} className="text-xl" />
          <span className="text-xs mt-1">{isDark ? 'Light' : 'Dark'}</span>
        </motion.button>
      </div>
    </nav>);

}