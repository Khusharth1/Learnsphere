"use client";

import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Trophy, Award, Flame, Target, BookOpen, Gamepad2, Brain, Settings, Edit, Star, Send, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function Profile() {
  const [feedbackText, setFeedbackText] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  
  const [helpName, setHelpName] = useState("");
  const [helpEmail, setHelpEmail] = useState("");
  const [helpDescription, setHelpDescription] = useState("");
  const [helpSubmitted, setHelpSubmitted] = useState(false);
  
  const [showFloatingChat, setShowFloatingChat] = useState(true);

  const achievements = [
    { id: 1, title: "First Steps", description: "Complete first lesson", icon: "🎯", unlocked: true },
    { id: 2, title: "Week Warrior", description: "7 day streak", icon: "🔥", unlocked: true },
    { id: 3, title: "Quiz Master", description: "100% on 5 quizzes", icon: "💯", unlocked: true },
    { id: 4, title: "Game Champion", description: "Win 10 mini-games", icon: "🎮", unlocked: true },
    { id: 5, title: "Speed Learner", description: "Complete 10 lessons in a day", icon: "⚡", unlocked: false },
    { id: 6, title: "AI Expert", description: "Ask AI 50 questions", icon: "🤖", unlocked: false },
    { id: 7, title: "Top 10", description: "Reach top 10 on leaderboard", icon: "🏆", unlocked: false },
    { id: 8, title: "Month Master", description: "30 day streak", icon: "📅", unlocked: false },
  ];

  const stats = [
    { label: "Lessons Completed", value: 47, icon: BookOpen, color: "text-[#40C4FF]" },
    { label: "Quizzes Passed", value: 32, icon: Brain, color: "text-[#00C853]" },
    { label: "Games Played", value: 156, icon: Gamepad2, color: "text-[#9C27B0]" },
    { label: "Total XP Earned", value: 8750, icon: Trophy, color: "text-[#FFD700]" },
  ];

  const recentActivity = [
    { type: "lesson", title: "Completed 'Searching Algorithms'", xp: 200, time: "2 hours ago" },
    { type: "game", title: "Won 'Code Rush' mini-game", xp: 50, time: "5 hours ago" },
    { type: "quiz", title: "Scored 100% on Arrays Quiz", xp: 150, time: "1 day ago" },
    { type: "lesson", title: "Completed 'Array Operations'", xp: 150, time: "1 day ago" },
    { type: "achievement", title: "Unlocked 'Quiz Master' achievement", xp: 100, time: "2 days ago" },
  ];

  const handleFeedbackSubmit = () => {
    if (feedbackText.trim() && rating > 0) {
      setFeedbackSubmitted(true);
      setTimeout(() => {
        setFeedbackText("");
        setRating(0);
        setFeedbackSubmitted(false);
      }, 3000);
    }
  };

  const handleHelpSubmit = () => {
    if (helpName.trim() && helpEmail.trim() && helpDescription.trim()) {
      setHelpSubmitted(true);
      setTimeout(() => {
        setHelpName("");
        setHelpEmail("");
        setHelpDescription("");
        setHelpSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 relative">
      {/* Profile Header */}
      <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-2 border-[#40C4FF]/20">
        <div className="flex items-start gap-6">
          <div className="relative">
            <Avatar className="w-32 h-32 border-4 border-white dark:border-gray-800 shadow-xl">
              <AvatarImage src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <Button size="icon" className="absolute -bottom-2 -right-2 rounded-full gradient-sky border-0 text-white">
              <Edit className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex-1">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">John Doe</h1>
                <p className="text-muted-foreground">john.doe@learnsphere.com</p>
              </div>
              <Button variant="outline" className="hover:scale-105 transition-all">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
            
            <div className="flex items-center gap-4 mb-4 flex-wrap">
              <Badge className="gradient-gold border-0 text-white text-lg px-4 py-2">
                <Trophy className="w-5 h-5 mr-2" />
                Level 11 - Algorithm Apprentice
              </Badge>
              <Badge className="gradient-fresh border-0 text-white px-4 py-2">
                <Flame className="w-4 h-4 mr-2" />
                15 Day Streak
              </Badge>
              <Badge className="gradient-sky border-0 text-white px-4 py-2">
                Rank #7
              </Badge>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold">Progress to Level 12</span>
                <span className="text-sm text-muted-foreground">8,750 / 10,000 XP</span>
              </div>
              <Progress value={87.5} className="h-3" />
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-6 hover:scale-105 transition-all">
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-lg bg-secondary ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="text-3xl font-bold">{stat.value.toLocaleString()}</div>
            </div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="achievements" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="feedback">📋 Feedback</TabsTrigger>
          <TabsTrigger value="support">🆘 Support</TabsTrigger>
        </TabsList>

        <TabsContent value="achievements" className="mt-6">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">🏆 Your Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    achievement.unlocked
                      ? "bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 border-[#FFD700]/30 hover:scale-105"
                      : "bg-secondary/50 border-border opacity-60"
                  }`}
                >
                  <div className="text-5xl mb-3 text-center">{achievement.icon}</div>
                  <h3 className="font-bold text-center mb-1">{achievement.title}</h3>
                  <p className="text-xs text-center text-muted-foreground">{achievement.description}</p>
                  {achievement.unlocked && (
                    <Badge className="w-full mt-3 gradient-fresh border-0 text-white justify-center">
                      Unlocked ✓
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="mt-6">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">📊 Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-all"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${
                    activity.type === "lesson" ? "bg-[#40C4FF]/20" :
                    activity.type === "game" ? "bg-[#9C27B0]/20" :
                    activity.type === "quiz" ? "bg-[#00C853]/20" :
                    "bg-[#FFD700]/20"
                  }`}>
                    {activity.type === "lesson" ? "📚" :
                     activity.type === "game" ? "🎮" :
                     activity.type === "quiz" ? "🧠" : "🏆"}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{activity.title}</div>
                    <div className="text-sm text-muted-foreground">{activity.time}</div>
                  </div>
                  <Badge className="gradient-sky border-0 text-white">
                    +{activity.xp} XP
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="feedback" className="mt-6">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">📋 Share Your Feedback</h2>
            <div className="space-y-6">
              <div>
                <label className="text-sm font-semibold mb-2 block">Your Feedback</label>
                <Textarea
                  placeholder="Tell us what you think about LearnSphere..."
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  className="min-h-32 resize-none"
                />
              </div>

              <div>
                <label className="text-sm font-semibold mb-3 block">Rate Your Experience</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="transition-all hover:scale-125"
                    >
                      <Star
                        className={`w-10 h-10 ${
                          star <= (hoverRating || rating)
                            ? "fill-[#FFD700] text-[#FFD700]"
                            : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {feedbackSubmitted ? (
                <div className="p-6 bg-gradient-to-r from-green-100 to-teal-100 dark:from-green-950/20 dark:to-teal-950/20 rounded-xl border-2 border-[#00C853] text-center animate-in fade-in zoom-in duration-500">
                  <div className="text-5xl mb-3">🎉</div>
                  <h3 className="text-2xl font-bold mb-2">Thanks for your feedback!</h3>
                  <p className="text-muted-foreground">Your input helps us improve LearnSphere</p>
                </div>
              ) : (
                <Button
                  className="w-full gradient-fresh border-0 text-white font-bold text-lg py-6 hover:scale-105 transition-all"
                  onClick={handleFeedbackSubmit}
                  disabled={!feedbackText.trim() || rating === 0}
                >
                  <Send className="w-5 h-5 mr-2" />
                  Submit Feedback
                </Button>
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="support" className="mt-6">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">🆘 Help & Support</h2>
            
            {/* Contact Information Box */}
            <Card className="p-6 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-950/20 dark:to-purple-950/20 border-2 border-[#40C4FF]/30 mb-6">
              <h3 className="text-xl font-bold mb-4">📞 Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#40C4FF]" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-semibold">manangupta1607@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#00C853]" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Contact</p>
                    <p className="font-semibold">9460031361</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#FF4081]" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-semibold">Barkat Nagar, Tonk Phatak, Jaipur</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Help Form */}
            {helpSubmitted ? (
              <div className="p-6 bg-gradient-to-r from-green-100 to-teal-100 dark:from-green-950/20 dark:to-teal-950/20 rounded-xl border-2 border-[#00C853] text-center animate-in fade-in zoom-in duration-500">
                <div className="text-5xl mb-3">✅</div>
                <h3 className="text-2xl font-bold mb-2">Message Sent Successfully!</h3>
                <p className="text-muted-foreground">We'll get back to you as soon as possible</p>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="text-lg font-bold">Send Us a Message</h3>
                <div>
                  <label className="text-sm font-semibold mb-2 block">Full Name</label>
                  <Input
                    placeholder="Enter your full name"
                    value={helpName}
                    onChange={(e) => setHelpName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-2 block">Email (Gmail)</label>
                  <Input
                    type="email"
                    placeholder="your.email@gmail.com"
                    value={helpEmail}
                    onChange={(e) => setHelpEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-2 block">Help Description</label>
                  <Textarea
                    placeholder="Describe your issue or question..."
                    value={helpDescription}
                    onChange={(e) => setHelpDescription(e.target.value)}
                    className="min-h-32 resize-none"
                  />
                </div>
                <Button
                  className="w-full gradient-sky border-0 text-white font-bold text-lg py-6 hover:scale-105 transition-all"
                  onClick={handleHelpSubmit}
                  disabled={!helpName.trim() || !helpEmail.trim() || !helpDescription.trim()}
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </div>
            )}
          </Card>
        </TabsContent>
      </Tabs>

      {/* Floating Chat Support Button */}
      {showFloatingChat && (
        <button
          onClick={() => alert("Chat support feature coming soon!")}
          className="fixed bottom-8 right-8 w-16 h-16 gradient-purple rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all glow-purple z-50 animate-bounce"
        >
          <MessageCircle className="w-7 h-7 text-white" />
        </button>
      )}
    </div>
  );
}