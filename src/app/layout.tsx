import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LearningProvider } from "@/contexts/LearningContext";

export const metadata: Metadata = {
  title: "LearnSphere - Gamified AI Learning Platform",
  description: "Learn Computer Science through gamified micro-lessons, quizzes, and AI assistance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <LearningProvider>
            {children}
          </LearningProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}