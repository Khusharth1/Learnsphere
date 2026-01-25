"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Zap, Target } from "lucide-react";

interface XPSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  gameTitle: string;
  subjectName: string;
  xpEarned: number;
  score: number;
  totalQuestions: number;
}

export default function XPSummaryModal({
  isOpen,
  onClose,
  gameTitle,
  subjectName,
  xpEarned,
  score,
  totalQuestions
}: XPSummaryModalProps) {
  if (!isOpen) return null;

  const percentage = Math.round((score / totalQuestions) * 100);
  const performance = percentage >= 80 ? "Excellent!" : percentage >= 60 ? "Good Job!" : "Keep Practicing!";
  const performanceColor = percentage >= 80 ? "text-[#00C853]" : percentage >= 60 ? "text-[#40C4FF]" : "text-[#FF4081]";

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <Card className="w-full max-w-md bg-gradient-to-br from-[#FFD700] via-[#FFA500] to-[#FF6B6B] border-4 border-white p-8 text-center animate-in zoom-in duration-500">
        {/* Trophy Animation */}
        <div className="mb-6 animate-bounce">
          <Trophy className="w-20 h-20 text-white mx-auto" />
        </div>

        {/* Game Complete Message */}
        <h2 className="text-3xl font-bold text-white mb-2">Game Complete! 🎉</h2>
        <p className="text-white/90 mb-6">
          <span className="font-semibold">{gameTitle}</span> - {subjectName}
        </p>

        {/* Stats */}
        <div className="space-y-4 mb-6">
          {/* XP Earned */}
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Zap className="w-6 h-6 text-white" />
              <span className="text-white text-lg font-semibold">XP Earned</span>
            </div>
            <div className="text-5xl font-bold text-white">+{xpEarned}</div>
          </div>

          {/* Score */}
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Target className="w-5 h-5 text-white" />
              <span className="text-white text-lg font-semibold">Your Score</span>
            </div>
            <div className="text-3xl font-bold text-white">
              {score} / {totalQuestions}
            </div>
            <Badge className="bg-white text-gray-900 mt-2 text-lg">
              {percentage}%
            </Badge>
          </div>

          {/* Performance */}
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
            <div className={`text-2xl font-bold ${performanceColor}`}>
              {performance}
            </div>
          </div>
        </div>

        {/* Stars */}
        <div className="flex justify-center gap-3 mb-6">
          <Star className={`w-10 h-10 ${percentage >= 33 ? "text-white fill-white" : "text-white/30"} animate-pulse`} />
          <Star className={`w-10 h-10 ${percentage >= 66 ? "text-white fill-white" : "text-white/30"} animate-pulse delay-75`} />
          <Star className={`w-10 h-10 ${percentage >= 90 ? "text-white fill-white" : "text-white/30"} animate-pulse delay-150`} />
        </div>

        {/* Close Button */}
        <Button
          onClick={onClose}
          className="w-full bg-white text-gray-900 hover:bg-gray-100 font-bold text-lg py-6"
        >
          Awesome! Continue Playing
        </Button>
      </Card>
    </div>
  );
}
