'use client';

import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { useTheme } from "@/app/components/ThemeProvider";

interface DesktopSidebarProps {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
}

const navItems = [
{ id: 'home', icon: 'mdi:home', label: 'Dashboard' },
{ id: 'learn', icon: 'mdi:book-open', label: 'Learning' },
{ id: 'chat', icon: 'mdi:brain', label: 'LearnAI' },
{ id: 'games', icon: 'mdi:gamepad', label: 'Mini-Games' },
{ id: 'leaderboard', icon: 'material-symbols:trophy', label: 'Leaderboard' },
{ id: 'profile', icon: 'mdi:account', label: 'Profile' }];


export default function DesktopSidebar({ activeScreen, setActiveScreen }: DesktopSidebarProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div data-editor-id="app/components/DesktopSidebar.tsx:22:5" className="hidden md:flex fixed left-0 top-0 h-screen w-64 bg-[var(--card)] border-r border-[var(--border)] flex-col transition-colors duration-200">
      {/* Logo + Theme */}
      <div data-editor-id="app/components/DesktopSidebar.tsx:24:7" className="p-6 flex items-center justify-between">
        <div data-editor-id="app/components/DesktopSidebar.tsx:25:9" className="flex items-center space-x-3">
          <div data-editor-id="app/components/DesktopSidebar.tsx:26:11" className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center">
            <Icon icon="mdi:brain" className="text-white text-xl" />
          </div>
          <div data-editor-id="app/components/DesktopSidebar.tsx:29:11">
            <h1 data-editor-id="app/components/DesktopSidebar.tsx:30:13" className="text-xl font-semibold text-[var(--text)]">EduNova</h1>
            <p data-editor-id="app/components/DesktopSidebar.tsx:31:13" className="text-sm text-[var(--muted)]">AI Learning</p>
          </div>
        </div>
        <button
          aria-label="Toggle theme"
          className="p-2 rounded-lg border border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)]"
          onClick={toggleTheme}>
          <Icon icon={isDark ? 'mdi:weather-sunny' : 'mdi:weather-night'} className="text-lg" />
        </button>
      </div>

      {/* Navigation */}
      <nav data-editor-id="app/components/DesktopSidebar.tsx:37:7" className="flex-1 px-4">
        <ul data-editor-id="app/components/DesktopSidebar.tsx:38:9" className="space-y-2">
          {navItems.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <li data-editor-id="app/components/DesktopSidebar.tsx:42:15" key={item.id}>
                <motion.button
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                  isActive ?
                  'bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20' :
                  'text-[var(--muted)] hover:bg-[var(--bg)] hover:text-[var(--text)]'}`
                  }
                  onClick={() => setActiveScreen(item.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}>

                  <Icon icon={item.icon} className="text-xl flex-shrink-0" />
                  <span data-editor-id="app/components/DesktopSidebar.tsx:54:19" className="font-medium">{item.label}</span>
                  {isActive &&
                  <motion.div
                    className="ml-auto w-2 h-2 bg-[var(--primary)] rounded-full"
                    layoutId="desktopActiveIndicator"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }} />

                  }
                </motion.button>
              </li>);

          })}
        </ul>
      </nav>

      {/* Footer */}
      <div data-editor-id="app/components/DesktopSidebar.tsx:71:7" className="p-4">
        <div data-editor-id="app/components/DesktopSidebar.tsx:72:9" className="bg-gradient-to-r from-[var(--primary)]/10 to-[var(--secondary)]/10 rounded-xl p-4">
          <div data-editor-id="app/components/DesktopSidebar.tsx:73:11" className="flex items-center space-x-3">
            <div data-editor-id="app/components/DesktopSidebar.tsx:74:13" className="w-8 h-8 bg-[var(--gold)] rounded-full flex items-center justify-center">
              <Icon icon="mdi:crown" className="text-white text-sm" />
            </div>
            <div data-editor-id="app/components/DesktopSidebar.tsx:77:13">
              <p data-editor-id="app/components/DesktopSidebar.tsx:78:15" className="text-sm font-medium text-[var(--text)]">Premium</p>
              <p data-editor-id="app/components/DesktopSidebar.tsx:79:15" className="text-xs text-[var(--muted)]">Upgrade for more</p>
            </div>
          </div>
        </div>
      </div>
    </div>);

}