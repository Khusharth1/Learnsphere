"use client";

import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";
import { motion } from "framer-motion";

interface LeaderEntry {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  level: number;
}

export default function LeaderboardPreview() {
  const leaders: LeaderEntry[] = [
    { rank: 1, name: "Alex Chen", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100", xp: 12450, level: 15 },
    { rank: 2, name: "Sarah Kim", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100", xp: 11890, level: 14 },
    { rank: 3, name: "Jordan Lee", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100", xp: 10320, level: 13 },
    { rank: 4, name: "You", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100", xp: 8750, level: 11 },
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-[#FFD700]" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-[#C0C0C0]" />;
    if (rank === 3) return <Award className="w-5 h-5 text-[#CD7F32]" />;
    return <span className="text-muted-foreground font-semibold">#{rank}</span>;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <Card className="p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">🏆 Top Learners</h2>
        <motion.button 
          className="text-sm text-[#40C4FF] hover:underline font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View All
        </motion.button>
      </div>
      <motion.div 
        className="space-y-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {leaders.map((leader) => (
          <motion.div
            key={leader.rank}
            variants={itemVariants}
            whileHover={{ scale: 1.02, x: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className={`flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer ${
              leader.name === "You"
                ? "bg-gradient-to-r from-[#40C4FF]/10 to-[#00C853]/10 border-2 border-[#40C4FF]/30 shadow-md"
                : "bg-secondary/50 hover:bg-secondary hover:shadow-md"
            }`}
          >
            <motion.div 
              className="w-8 flex justify-center"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              {getRankIcon(leader.rank)}
            </motion.div>
            <Avatar className="w-12 h-12 border-2 border-[#40C4FF]/30">
              <AvatarImage src={leader.avatar} />
              <AvatarFallback>{leader.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="font-semibold">{leader.name}</div>
              <div className="text-sm text-muted-foreground">Level {leader.level}</div>
            </div>
            <Badge className="gradient-sky border-0 text-white font-semibold shadow-sm">
              {leader.xp.toLocaleString()} XP
            </Badge>
          </motion.div>
        ))}
      </motion.div>
    </Card>
  );
}