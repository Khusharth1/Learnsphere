"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

interface SubjectSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSubject: (subjectId: string, subjectName: string) => void;
  gameTitle: string;
}

const subjects = [
  {
    id: "c",
    name: "C Programming",
    icon: "💻",
    color: "from-blue-100 to-blue-200",
    borderColor: "border-blue-500",
  },
  {
    id: "cpp",
    name: "C++",
    icon: "⚡",
    color: "from-purple-100 to-purple-200",
    borderColor: "border-purple-500",
  },
  {
    id: "python",
    name: "Python",
    icon: "🐍",
    color: "from-green-100 to-green-200",
    borderColor: "border-green-500",
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    icon: "🔗",
    color: "from-orange-100 to-orange-200",
    borderColor: "border-orange-500",
  },
  {
    id: "oop",
    name: "Object-Oriented Programming",
    icon: "🎯",
    color: "from-pink-100 to-pink-200",
    borderColor: "border-pink-500",
  }
];

export default function SubjectSelectorModal({
  isOpen,
  onClose,
  onSelectSubject,
  gameTitle
}: SubjectSelectorModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-card p-8 relative animate-in zoom-in duration-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-[#40C4FF] to-[#9C27B0] bg-clip-text text-transparent mb-2">
            Choose Your Subject
          </h2>
          <p className="text-muted-foreground text-lg">
            Playing: <span className="font-semibold">{gameTitle}</span>
          </p>
          <Badge className="gradient-gold border-0 text-white mt-3">
            Game content will adapt to your chosen subject
          </Badge>
        </div>

        {/* Subject Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => (
            <Card
              key={subject.id}
              className={`p-6 bg-gradient-to-br ${subject.color} border-2 ${subject.borderColor} hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer group`}
              onClick={() => onSelectSubject(subject.id, subject.name)}
            >
              <div className="text-center space-y-3">
                <div className="text-5xl mx-auto group-hover:scale-110 transition-transform">
                  {subject.icon}
                </div>
                <h3 className="font-bold text-lg group-hover:scale-105 transition-transform">
                  {subject.name}
                </h3>
                <Button className="w-full gradient-sky border-0 text-white text-sm hover:scale-105 transition-all">
                  Select →
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            💡 Choose a subject to customize the game questions and challenges
          </p>
        </div>
      </Card>
    </div>
  );
}
