"use client";

import { Home, BookOpen, Gamepad2, Trophy, User, Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";

interface NavigationProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export default function Navigation({ activeSection, onNavigate }: NavigationProps) {
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { id: "dashboard", label: "Home", icon: Home },
    { id: "learn", label: "Learn", icon: BookOpen },
    { id: "mini-games", label: "Games", icon: Gamepad2 },
    { id: "leaderboard", label: "Leaderboard", icon: Trophy },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-[#0A0A0A] border-t border-border shadow-2xl z-40 md:top-0 md:bottom-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-around md:justify-between py-3">
          {/* Logo - Desktop only */}
          <motion.div 
            className="hidden md:flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="w-10 h-10 gradient-sky rounded-xl flex items-center justify-center glow-blue shadow-lg"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <motion.span 
                className="text-white font-bold text-xl"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              >
                L
              </motion.span>
            </motion.div>
            <span className="font-bold text-xl bg-gradient-to-r from-[#40C4FF] to-[#00C853] bg-clip-text text-transparent">
              LearnSphere
            </span>
          </motion.div>

          {/* Nav Items */}
          <div className="flex items-center gap-1 md:gap-2">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-lg transition-all ${
                  activeSection === item.id
                    ? "bg-gradient-to-r from-[#40C4FF] to-[#00C853] text-white scale-105 shadow-md"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-xs md:text-sm font-medium">{item.label}</span>
              </motion.button>
            ))}
            
            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className="flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-lg transition-all text-muted-foreground hover:bg-secondary hover:text-foreground"
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle theme"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navItems.length * 0.05 }}
            >
              <motion.div
                key={theme}
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 180, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {theme === "light" ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </motion.div>
              <span className="text-xs md:text-sm font-medium hidden md:inline">
                {theme === "light" ? "Dark" : "Light"}
              </span>
            </motion.button>
          </div>
        </div>
      </div>
    </nav>
  );
}