"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Gamepad2, Trophy, Clock, Star, Zap, Target, Brain, Swords, Timer, Flame } from "lucide-react";
import SubjectSelectorModal from "@/components/SubjectSelectorModal";
import XPSummaryModal from "@/components/XPSummaryModal";

export default function MiniGames() {
  const [showSubjectSelector, setShowSubjectSelector] = useState(false);
  const [showXPSummary, setShowXPSummary] = useState(false);
  const [selectedGame, setSelectedGame] = useState<any>(null);
  const [selectedSubject, setSelectedSubject] = useState<string>("");

  const games = [
    {
      id: 1,
      title: "Algorithm Race",
      description: "Race against time to implement algorithms correctly!",
      difficulty: "Hard",
      xpReward: 200,
      timeLimit: "15 min",
      icon: "🏎️",
      gradient: "from-red-400 to-orange-500",
      plays: 2341,
      featured: true,
    },
    {
      id: 2,
      title: "Memory Master",
      description: "Remember code patterns and data structure sequences",
      difficulty: "Medium",
      xpReward: 150,
      timeLimit: "8 min",
      icon: "🧠",
      gradient: "from-purple-400 to-pink-500",
      plays: 1876,
      featured: true,
    },
    {
      id: 3,
      title: "Syntax Ninja",
      description: "Spot and fix syntax errors at lightning speed!",
      difficulty: "Medium",
      xpReward: 120,
      timeLimit: "6 min",
      icon: "🥷",
      gradient: "from-indigo-400 to-purple-500",
      plays: 3102,
      featured: true,
    },
    {
      id: 4,
      title: "Code Rush",
      description: "Type code snippets as fast as you can!",
      difficulty: "Easy",
      xpReward: 50,
      timeLimit: "2 min",
      icon: "⚡",
      gradient: "from-yellow-400 to-orange-500",
      plays: 4234,
    },
    {
      id: 5,
      title: "Logic Puzzle Master",
      description: "Solve complex logical challenges and brain teasers",
      difficulty: "Hard",
      xpReward: 180,
      timeLimit: "12 min",
      icon: "🧩",
      gradient: "from-teal-400 to-cyan-500",
      plays: 1567,
    },
    {
      id: 6,
      title: "Bug Hunter",
      description: "Find and fix bugs in the code before time runs out",
      difficulty: "Hard",
      xpReward: 150,
      timeLimit: "10 min",
      icon: "🐛",
      gradient: "from-red-400 to-pink-500",
      plays: 2567,
    },
    {
      id: 7,
      title: "Memory Stack Challenge",
      description: "Remember the sequence of function calls and stack operations",
      difficulty: "Medium",
      xpReward: 110,
      timeLimit: "5 min",
      icon: "📚",
      gradient: "from-green-400 to-teal-500",
      plays: 1734,
    },
    {
      id: 8,
      title: "Code Completion Sprint",
      description: "Complete code faster than other players in real-time",
      difficulty: "Easy",
      xpReward: 80,
      timeLimit: "4 min",
      icon: "💨",
      gradient: "from-blue-400 to-indigo-500",
      plays: 2989,
    },
    {
      id: 9,
      title: "Data Structure Builder",
      description: "Build complex data structures from scratch",
      difficulty: "Hard",
      xpReward: 200,
      timeLimit: "15 min",
      icon: "🏗️",
      gradient: "from-orange-400 to-red-500",
      plays: 1445,
    },
    {
      id: 10,
      title: "Pattern Matcher",
      description: "Match regex patterns and test string validations",
      difficulty: "Medium",
      xpReward: 130,
      timeLimit: "7 min",
      icon: "🎯",
      gradient: "from-pink-400 to-rose-500",
      plays: 1823,
    },
    {
      id: 11,
      title: "Code Duel",
      description: "Compete head-to-head with another player in coding challenges",
      difficulty: "Hard",
      xpReward: 250,
      timeLimit: "20 min",
      icon: "⚔️",
      gradient: "from-violet-400 to-purple-500",
      plays: 987,
    },
    {
      id: 12,
      title: "Complexity Calculator",
      description: "Calculate time and space complexity of algorithms quickly",
      difficulty: "Medium",
      xpReward: 140,
      timeLimit: "8 min",
      icon: "📊",
      gradient: "from-cyan-400 to-blue-500",
      plays: 2156,
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "bg-[#00C853] text-white";
      case "Medium": return "bg-[#FFD700] text-black";
      case "Hard": return "bg-[#FF4081] text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  const handlePlayGame = (game: any) => {
    setSelectedGame(game);
    setShowSubjectSelector(true);
  };

  const handleSubjectSelect = (subjectId: string, subjectName: string) => {
    setSelectedSubject(subjectName);
    setShowSubjectSelector(false);
    
    // Simulate game play - after 2 seconds, show XP summary
    setTimeout(() => {
      setShowXPSummary(true);
    }, 2000);
  };

  const handleCloseXPSummary = () => {
    setShowXPSummary(false);
    setSelectedGame(null);
    setSelectedSubject("");
  };

  const featuredGames = games.filter(game => game.featured);
  const regularGames = games.filter(game => !game.featured);

  return (
    <>
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-[#9C27B0] to-[#FF4081] bg-clip-text text-transparent">
              🎮 Mini-Games Arena
            </h1>
            <p className="text-muted-foreground mt-2">Learn through play - earn XP while having fun!</p>
          </div>
          <Card className="p-4 gradient-gold border-0">
            <div className="text-center text-white">
              <Trophy className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold">850</div>
              <div className="text-xs opacity-90">Game XP</div>
            </div>
          </Card>
        </div>

        {/* Featured Games Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Flame className="w-6 h-6 text-[#FF4081]" />
            <h2 className="text-2xl font-bold">🔥 Featured Challenges</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredGames.map((game) => (
              <Card
                key={game.id}
                className="overflow-hidden hover:scale-105 transition-all duration-300 border-2 border-[#FFD700] hover:border-[#FF4081] cursor-pointer relative"
              >
                <div className="absolute top-3 right-3 z-10">
                  <Badge className="gradient-gold border-0 text-white font-bold">
                    <Star className="w-3 h-3 mr-1" />
                    FEATURED
                  </Badge>
                </div>
                <div className={`h-32 bg-gradient-to-br ${game.gradient} flex items-center justify-center text-6xl relative`}>
                  {game.icon}
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-xl">{game.title}</h3>
                      <Badge className={getDifficultyColor(game.difficulty)}>
                        {game.difficulty}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{game.description}</p>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {game.timeLimit}
                    </div>
                    <div className="flex items-center gap-1">
                      <Gamepad2 className="w-4 h-4" />
                      {game.plays} plays
                    </div>
                  </div>

                  <Button 
                    onClick={() => handlePlayGame(game)}
                    className="w-full gradient-sky border-0 text-white hover:scale-105 transition-all font-bold"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Play Now - Earn {game.xpReward} XP
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* All Games Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Target className="w-6 h-6 text-[#40C4FF]" />
            <h2 className="text-2xl font-bold">All Games</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularGames.map((game) => (
              <Card
                key={game.id}
                className="overflow-hidden hover:scale-105 transition-all duration-300 border-2 hover:border-[#40C4FF]/50 cursor-pointer"
              >
                <div className={`h-32 bg-gradient-to-br ${game.gradient} flex items-center justify-center text-6xl`}>
                  {game.icon}
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-xl">{game.title}</h3>
                      <Badge className={getDifficultyColor(game.difficulty)}>
                        {game.difficulty}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{game.description}</p>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {game.timeLimit}
                    </div>
                    <div className="flex items-center gap-1">
                      <Gamepad2 className="w-4 h-4" />
                      {game.plays} plays
                    </div>
                  </div>

                  <Button 
                    onClick={() => handlePlayGame(game)}
                    className="w-full gradient-sky border-0 text-white hover:scale-105 transition-all"
                  >
                    <Star className="w-4 h-4 mr-2" />
                    Play Now - Earn {game.xpReward} XP
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <Card className="p-6 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 border-2 border-[#40C4FF]/30">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-[#40C4FF]">12</div>
              <div className="text-sm text-muted-foreground">Total Games</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#00C853]">850 XP</div>
              <div className="text-sm text-muted-foreground">Total Earned</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#FFD700]">45</div>
              <div className="text-sm text-muted-foreground">Games Played</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#FF4081]">78%</div>
              <div className="text-sm text-muted-foreground">Win Rate</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Subject Selector Modal */}
      <SubjectSelectorModal
        isOpen={showSubjectSelector}
        onClose={() => setShowSubjectSelector(false)}
        onSelectSubject={handleSubjectSelect}
        gameTitle={selectedGame?.title || ""}
      />

      {/* XP Summary Modal */}
      {selectedGame && (
        <XPSummaryModal
          isOpen={showXPSummary}
          onClose={handleCloseXPSummary}
          gameTitle={selectedGame.title}
          subjectName={selectedSubject}
          xpEarned={selectedGame.xpReward}
          score={Math.floor(Math.random() * 10) + 5}
          totalQuestions={10}
        />
      )}
    </>
  );
}