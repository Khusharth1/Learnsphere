"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Zap, Trophy, Flame, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface DashboardHeaderProps {
  userName: string;
  currentXP: number;
  nextLevelXP: number;
  rank: string;
  dailyStreak: number;
}

export default function DashboardHeader({
  userName,
  currentXP,
  nextLevelXP,
  rank,
  dailyStreak,
}: DashboardHeaderProps) {
  const progress = (currentXP / nextLevelXP) * 100;
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedProgress(progress), 100);
    return () => clearTimeout(timer);
  }, [progress]);

  return (
    <div className="space-y-4">
      {/* Welcome Section */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#40C4FF] to-[#00C853] bg-clip-text text-transparent">
            Welcome back, {userName}! 🚀
          </h1>
          <p className="text-muted-foreground mt-1">Keep up the amazing progress!</p>
        </motion.div>
        <motion.div 
          className="flex gap-3"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.div
            whileHover={{ scale: 1.05, rotate: [0, -5, 5, -5, 0] }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-3 gradient-fresh glow-green border-0 shadow-lg">
              <div className="flex items-center gap-2 text-white">
                <Flame className="w-5 h-5" />
                <div>
                  <div className="text-2xl font-bold">{dailyStreak}</div>
                  <div className="text-xs opacity-90">Day Streak</div>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>

      {/* XP Progress Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950/20 dark:to-green-950/20 border-2 border-[#40C4FF]/20 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="p-3 gradient-gold glow-gold rounded-xl shadow-md"
              >
                <Trophy className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold">{rank}</h3>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
                  >
                    <Badge className="gradient-sky border-0 text-white shadow-sm">
                      <Star className="w-3 h-3 mr-1" />
                      Level {Math.floor(currentXP / 1000) + 1}
                    </Badge>
                  </motion.div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {currentXP.toLocaleString()} / {nextLevelXP.toLocaleString()} XP
                </p>
              </div>
            </div>
            <motion.div 
              className="text-right"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-2 text-[#40C4FF] font-semibold">
                <Zap className="w-5 h-5" />
                +{(nextLevelXP - currentXP).toLocaleString()} XP to next level
              </div>
            </motion.div>
          </div>
          <div className="relative">
            <Progress value={animatedProgress} className="h-3 bg-white dark:bg-[#2A2A2A]" />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute top-0 right-0 w-2 h-3 bg-white rounded-full"
              style={{ left: `${animatedProgress}%` }}
            />
          </div>
        </Card>
      </motion.div>
    </div>
  );
}