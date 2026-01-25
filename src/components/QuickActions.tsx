"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, MessageSquare, Gamepad2, Trophy, Brain, Sparkles } from "lucide-react";
import { useLearning } from "@/contexts/LearningContext";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

interface QuickActionsProps {
  onNavigate: (section: string) => void;
}

export default function QuickActions({ onNavigate }: QuickActionsProps) {
  const { lastActiveSubject } = useLearning();

  const actions = [
    {
      id: "ai-chat",
      title: "Ask AI Assistant",
      description: "Get instant help",
      icon: MessageSquare,
      gradient: "gradient-purple",
      glow: "glow-purple",
    },
    {
      id: "mini-games",
      title: "Play Mini-Games",
      description: "Learn through play",
      icon: Gamepad2,
      gradient: "gradient-fresh",
      glow: "glow-green",
    },
    {
      id: "leaderboard",
      title: "View Leaderboard",
      description: "See top learners",
      icon: Trophy,
      gradient: "gradient-gold",
      glow: "glow-gold",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Dynamic Continue Learning Card */}
      <motion.div
        variants={cardVariants}
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Card
          className="p-6 cursor-pointer border-2 hover:border-[#40C4FF]/50 shadow-md hover:shadow-xl transition-all h-full"
          onClick={() => onNavigate("learn")}
        >
          {lastActiveSubject ? (
            <div className="space-y-3">
              <motion.div 
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${lastActiveSubject.color} glow-blue flex items-center justify-center mb-4 shadow-lg`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-3xl">{lastActiveSubject.icon}</span>
              </motion.div>
              <h3 className="font-bold text-lg mb-1">Continue Learning</h3>
              <p className="text-sm text-muted-foreground line-clamp-1">
                {lastActiveSubject.name}: {lastActiveSubject.lastTopic}
              </p>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-bold text-[#00C853]">{lastActiveSubject.progress}%</span>
                </div>
                <Progress value={lastActiveSubject.progress} className="h-2" />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <motion.div 
                className="w-14 h-14 rounded-xl gradient-sky glow-blue flex items-center justify-center mb-4 shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <BookOpen className="w-7 h-7 text-white" />
              </motion.div>
              <h3 className="font-bold text-lg mb-1">Continue Learning</h3>
              <p className="text-sm text-muted-foreground">Pick up where you left off</p>
            </div>
          )}
        </Card>
      </motion.div>

      {actions.map((action, index) => (
        <motion.div
          key={action.id}
          variants={cardVariants}
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <Card
            className="p-6 cursor-pointer border-2 hover:border-[#40C4FF]/50 shadow-md hover:shadow-xl transition-all h-full"
            onClick={() => onNavigate(action.id)}
          >
            <motion.div 
              className={`w-14 h-14 rounded-xl ${action.gradient} ${action.glow} flex items-center justify-center mb-4 shadow-lg`}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <action.icon className="w-7 h-7 text-white" />
            </motion.div>
            <h3 className="font-bold text-lg mb-1">{action.title}</h3>
            <p className="text-sm text-muted-foreground">{action.description}</p>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}