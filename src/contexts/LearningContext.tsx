"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface LastActiveSubject {
  id: string;
  name: string;
  icon: string;
  progress: number;
  lastTopic: string;
  color: string;
}

interface LearningContextType {
  lastActiveSubject: LastActiveSubject | null;
  setLastActiveSubject: (subject: LastActiveSubject) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
}

const LearningContext = createContext<LearningContextType | undefined>(undefined);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [lastActiveSubject, setLastActiveSubjectState] = useState<LastActiveSubject | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    const savedSubject = localStorage.getItem("lastActiveSubject");
    const savedSoundPreference = localStorage.getItem("soundEnabled");
    
    if (savedSubject) {
      setLastActiveSubjectState(JSON.parse(savedSubject));
    } else {
      // Default to Python for demo
      setLastActiveSubjectState({
        id: "python",
        name: "Python",
        icon: "🐍",
        progress: 40,
        lastTopic: "3.2 for Loops",
        color: "from-green-100 to-green-200"
      });
    }
    
    if (savedSoundPreference !== null) {
      setSoundEnabled(savedSoundPreference === "true");
    }
  }, []);

  const setLastActiveSubject = (subject: LastActiveSubject) => {
    setLastActiveSubjectState(subject);
    localStorage.setItem("lastActiveSubject", JSON.stringify(subject));
  };

  const toggleSound = () => {
    setSoundEnabled(prev => {
      const newValue = !prev;
      localStorage.setItem("soundEnabled", String(newValue));
      return newValue;
    });
  };

  return (
    <LearningContext.Provider value={{ lastActiveSubject, setLastActiveSubject, soundEnabled, toggleSound }}>
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const context = useContext(LearningContext);
  if (context === undefined) {
    throw new Error("useLearning must be used within a LearningProvider");
  }
  return context;
}
