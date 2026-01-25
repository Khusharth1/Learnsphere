"use client";

import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Medal, Award, Crown, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Leaderboard() {
  const topLearners = [
    { rank: 1, name: "Alex Chen", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100", xp: 12450, level: 15, streak: 45, change: "+2" },
    { rank: 2, name: "Sarah Kim", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100", xp: 11890, level: 14, streak: 38, change: "0" },
    { rank: 3, name: "Jordan Lee", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100", xp: 10320, level: 13, streak: 32, change: "+1" },
    { rank: 4, name: "Maya Patel", avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100", xp: 9870, level: 12, streak: 28, change: "-1" },
    { rank: 5, name: "Chris Wong", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100", xp: 9420, level: 12, streak: 25, change: "+3" },
    { rank: 6, name: "Emma Davis", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100", xp: 8950, level: 11, streak: 22, change: "0" },
    { rank: 7, name: "You", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100", xp: 8750, level: 11, streak: 15, change: "+2" },
    { rank: 8, name: "Ryan Garcia", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100", xp: 8320, level: 10, streak: 18, change: "-2" },
    { rank: 9, name: "Lisa Chen", avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100", xp: 7980, level: 10, streak: 20, change: "+1" },
    { rank: 10, name: "Tom Wilson", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100", xp: 7650, level: 9, streak: 12, change: "0" },
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-6 h-6 text-[#FFD700]" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-[#C0C0C0]" />;
    if (rank === 3) return <Award className="w-6 h-6 text-[#CD7F32]" />;
    return <span className="text-muted-foreground font-bold text-lg">#{rank}</span>;
  };

  const getRankChangeColor = (change: string) => {
    if (change.startsWith("+")) return "text-[#00C853]";
    if (change.startsWith("-")) return "text-[#F44336]";
    return "text-muted-foreground";
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  const podiumVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        type: "spring",
        stiffness: 100
      }
    })
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#FFD700] to-[#FF4081] bg-clip-text text-transparent">
            🏆 Global Leaderboard
          </h1>
          <p className="text-muted-foreground mt-2">Compete with learners worldwide</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ scale: 1.05, rotate: [0, -5, 5, -5, 0] }}
        >
          <Card className="p-4 gradient-gold border-0 glow-gold shadow-lg">
            <div className="flex items-center gap-3 text-white">
              <Crown className="w-8 h-8" />
              <div>
                <div className="text-2xl font-bold">#7</div>
                <div className="text-xs opacity-90">Your Rank</div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      <Tabs defaultValue="all-time" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all-time">All Time</TabsTrigger>
          <TabsTrigger value="monthly">This Month</TabsTrigger>
          <TabsTrigger value="weekly">This Week</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all-time" className="mt-6">
          <Card className="p-6 shadow-lg">
            {/* Top 3 Podium */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {topLearners.slice(0, 3).map((learner, idx) => {
                const heights = ["h-48", "h-56", "h-44"];
                const orders = [1, 0, 2];
                const actualIdx = orders.indexOf(idx);
                
                return (
                  <motion.div
                    key={learner.rank}
                    custom={idx}
                    variants={podiumVariants}
                    initial="hidden"
                    animate="visible"
                    className={`flex flex-col items-center justify-end ${idx === 1 ? 'order-1' : idx === 0 ? 'order-2' : 'order-3'}`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, y: -10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Avatar className="w-20 h-20 border-4 border-[#FFD700] mb-3 shadow-lg">
                        <AvatarImage src={learner.avatar} />
                        <AvatarFallback>{learner.name[0]}</AvatarFallback>
                      </Avatar>
                    </motion.div>
                    <h3 className="font-bold text-lg mb-1">{learner.name}</h3>
                    <Badge className="gradient-gold border-0 text-white mb-3 shadow-sm">
                      {learner.xp.toLocaleString()} XP
                    </Badge>
                    <motion.div
                      className={`w-full ${heights[actualIdx]} gradient-${idx === 1 ? 'gold' : idx === 0 ? 'sky' : 'purple'} rounded-t-xl flex items-center justify-center shadow-lg`}
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      transition={{ delay: 0.5 + idx * 0.2, type: "spring", stiffness: 100 }}
                    >
                      <motion.div 
                        className="text-white text-5xl"
                        animate={{ rotate: [0, 10, -10, 10, 0] }}
                        transition={{ delay: 1 + idx * 0.2, duration: 0.5 }}
                      >
                        {idx === 1 ? '🥇' : idx === 0 ? '🥈' : '🥉'}
                      </motion.div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>

            {/* Rest of the leaderboard */}
            <motion.div 
              className="space-y-2"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {topLearners.slice(3).map((learner) => (
                <motion.div
                  key={learner.rank}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer ${
                    learner.name === "You"
                      ? "bg-gradient-to-r from-[#40C4FF]/10 to-[#00C853]/10 border-2 border-[#40C4FF]/30 shadow-md"
                      : "bg-secondary/50 hover:bg-secondary hover:shadow-md"
                  }`}
                >
                  <motion.div 
                    className="w-12 flex justify-center"
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {getRankIcon(learner.rank)}
                  </motion.div>
                  <Avatar className="w-12 h-12 border-2 border-[#40C4FF]/30">
                    <AvatarImage src={learner.avatar} />
                    <AvatarFallback>{learner.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-semibold">{learner.name}</div>
                    <div className="text-sm text-muted-foreground">Level {learner.level} • {learner.streak} day streak 🔥</div>
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-semibold ${getRankChangeColor(learner.change)}`}>
                    {learner.change !== "0" && <TrendingUp className="w-4 h-4" />}
                    {learner.change !== "0" && learner.change}
                  </div>
                  <Badge className="gradient-sky border-0 text-white font-semibold px-4 shadow-sm">
                    {learner.xp.toLocaleString()} XP
                  </Badge>
                </motion.div>
              ))}
            </motion.div>
          </Card>
        </TabsContent>
        
        <TabsContent value="monthly">
          <Card className="p-6">
            <p className="text-center text-muted-foreground py-8">Monthly rankings coming soon!</p>
          </Card>
        </TabsContent>
        
        <TabsContent value="weekly">
          <Card className="p-6">
            <p className="text-center text-muted-foreground py-8">Weekly rankings coming soon!</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}