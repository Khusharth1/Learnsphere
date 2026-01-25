"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronRight, PlayCircle, Code, Brain, Award, Trophy, MessageSquare, ArrowLeft, CheckCircle, Lock, Flame, Zap, Star, Volume2, VolumeX } from "lucide-react";
import { useLearning } from "@/contexts/LearningContext";
import { playUnlockSound } from "@/lib/sounds";

interface LearningScreenProps {
  onOpenChat: () => void;
}

// Subject data with icons and progress
const subjects = [
  {
    id: "c",
    name: "C Programming",
    icon: "💻",
    color: "from-blue-100 to-blue-200",
    borderColor: "border-blue-500",
    progress: 35,
    modules: 12,
    completedModules: 4
  },
  {
    id: "cpp",
    name: "C++",
    icon: "⚡",
    color: "from-purple-100 to-purple-200",
    borderColor: "border-purple-500",
    progress: 25,
    modules: 12,
    completedModules: 3
  },
  {
    id: "python",
    name: "Python",
    icon: "🐍",
    color: "from-green-100 to-green-200",
    borderColor: "border-green-500",
    progress: 40,
    modules: 11,
    completedModules: 4
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    icon: "🔗",
    color: "from-orange-100 to-orange-200",
    borderColor: "border-orange-500",
    progress: 20,
    modules: 13,
    completedModules: 3
  },
  {
    id: "oop",
    name: "Object-Oriented Programming",
    icon: "🎯",
    color: "from-pink-100 to-pink-200",
    borderColor: "border-pink-500",
    progress: 30,
    modules: 10,
    completedModules: 3
  }
];

// Module data with subchapters
const moduleData: Record<string, Array<{
  title: string;
  xp: number;
  status: "completed" | "in-progress" | "locked";
  subchapters: Array<{
    title: string;
    xp: number;
    status: "completed" | "in-progress" | "locked";
  }>;
}>> = {
  c: [
    { 
      title: "Chapter 1: Introduction to C Programming", 
      xp: 500, 
      status: "completed",
      subchapters: [
        { title: "1.1 History of C Language", xp: 50, status: "completed" },
        { title: "1.2 Setting Up Development Environment", xp: 50, status: "completed" },
        { title: "1.3 Your First C Program", xp: 60, status: "completed" },
        { title: "1.4 Understanding Compilation Process", xp: 70, status: "completed" },
        { title: "1.5 Basic Structure of C Programs", xp: 80, status: "completed" },
        { title: "1.6 Comments and Documentation", xp: 50, status: "completed" },
      ]
    },
    { 
      title: "Chapter 2: Variables and Data Types", 
      xp: 600, 
      status: "completed",
      subchapters: [
        { title: "2.1 Primitive Data Types", xp: 60, status: "completed" },
        { title: "2.2 Variable Declaration and Initialization", xp: 70, status: "completed" },
        { title: "2.3 Type Modifiers (signed, unsigned)", xp: 80, status: "completed" },
        { title: "2.4 Constants and Literals", xp: 60, status: "completed" },
        { title: "2.5 Type Casting and Conversion", xp: 90, status: "completed" },
        { title: "2.6 Enumeration Types", xp: 70, status: "completed" },
        { title: "2.7 Scope and Lifetime of Variables", xp: 80, status: "completed" },
      ]
    },
    { 
      title: "Chapter 3: Operators and Expressions", 
      xp: 550, 
      status: "in-progress",
      subchapters: [
        { title: "3.1 Arithmetic Operators", xp: 60, status: "completed" },
        { title: "3.2 Relational and Logical Operators", xp: 70, status: "completed" },
        { title: "3.3 Bitwise Operators", xp: 80, status: "in-progress" },
        { title: "3.4 Assignment Operators", xp: 60, status: "locked" },
        { title: "3.5 Increment and Decrement Operators", xp: 70, status: "locked" },
        { title: "3.6 Conditional (Ternary) Operator", xp: 80, status: "locked" },
        { title: "3.7 Operator Precedence and Associativity", xp: 90, status: "locked" },
      ]
    },
    { 
      title: "Chapter 4: Control Flow Statements", 
      xp: 650, 
      status: "locked",
      subchapters: [
        { title: "4.1 if and if-else Statements", xp: 70, status: "locked" },
        { title: "4.2 Nested if Statements", xp: 80, status: "locked" },
        { title: "4.3 switch-case Statements", xp: 90, status: "locked" },
        { title: "4.4 while Loop", xp: 70, status: "locked" },
        { title: "4.5 do-while Loop", xp: 70, status: "locked" },
        { title: "4.6 for Loop", xp: 80, status: "locked" },
        { title: "4.7 Nested Loops", xp: 90, status: "locked" },
        { title: "4.8 break and continue Statements", xp: 80, status: "locked" },
      ]
    },
    { 
      title: "Chapter 5: Functions", 
      xp: 700, 
      status: "locked",
      subchapters: [
        { title: "5.1 Function Declaration and Definition", xp: 80, status: "locked" },
        { title: "5.2 Function Parameters and Arguments", xp: 90, status: "locked" },
        { title: "5.3 Return Values", xp: 80, status: "locked" },
        { title: "5.4 Call by Value vs Call by Reference", xp: 100, status: "locked" },
        { title: "5.5 Recursive Functions", xp: 120, status: "locked" },
        { title: "5.6 Storage Classes", xp: 90, status: "locked" },
      ]
    },
    { 
      title: "Chapter 6: Arrays", 
      xp: 650, 
      status: "locked",
      subchapters: [
        { title: "6.1 One-Dimensional Arrays", xp: 80, status: "locked" },
        { title: "6.2 Multi-Dimensional Arrays", xp: 100, status: "locked" },
        { title: "6.3 Array Initialization", xp: 70, status: "locked" },
        { title: "6.4 Passing Arrays to Functions", xp: 90, status: "locked" },
        { title: "6.5 Array Searching Algorithms", xp: 100, status: "locked" },
        { title: "6.6 Array Sorting Algorithms", xp: 110, status: "locked" },
        { title: "6.7 Character Arrays and Strings", xp: 100, status: "locked" },
      ]
    },
    { 
      title: "Chapter 7: Pointers", 
      xp: 800, 
      status: "locked",
      subchapters: [
        { title: "7.1 Introduction to Pointers", xp: 90, status: "locked" },
        { title: "7.2 Pointer Declaration and Initialization", xp: 100, status: "locked" },
        { title: "7.3 Pointer Arithmetic", xp: 110, status: "locked" },
        { title: "7.4 Pointers and Arrays", xp: 100, status: "locked" },
        { title: "7.5 Pointers to Pointers", xp: 120, status: "locked" },
        { title: "7.6 Function Pointers", xp: 130, status: "locked" },
        { title: "7.7 Dynamic Memory Allocation", xp: 150, status: "locked" },
      ]
    },
    { 
      title: "Chapter 8: Strings", 
      xp: 600, 
      status: "locked",
      subchapters: [
        { title: "8.1 String Fundamentals", xp: 70, status: "locked" },
        { title: "8.2 String Input/Output Functions", xp: 80, status: "locked" },
        { title: "8.3 String Manipulation Functions", xp: 90, status: "locked" },
        { title: "8.4 String Comparison Functions", xp: 80, status: "locked" },
        { title: "8.5 String Searching Functions", xp: 90, status: "locked" },
        { title: "8.6 String Tokenization", xp: 100, status: "locked" },
      ]
    },
    { 
      title: "Chapter 9: Structures and Unions", 
      xp: 700, 
      status: "locked",
      subchapters: [
        { title: "9.1 Defining Structures", xp: 80, status: "locked" },
        { title: "9.2 Accessing Structure Members", xp: 70, status: "locked" },
        { title: "9.3 Nested Structures", xp: 90, status: "locked" },
        { title: "9.4 Arrays of Structures", xp: 100, status: "locked" },
        { title: "9.5 Pointers to Structures", xp: 110, status: "locked" },
        { title: "9.6 Unions and Their Applications", xp: 120, status: "locked" },
        { title: "9.7 typedef and Structure", xp: 90, status: "locked" },
        { title: "9.8 Bit Fields", xp: 100, status: "locked" },
      ]
    },
    { 
      title: "Chapter 10: File Handling", 
      xp: 750, 
      status: "locked",
      subchapters: [
        { title: "10.1 Introduction to File I/O", xp: 80, status: "locked" },
        { title: "10.2 Opening and Closing Files", xp: 90, status: "locked" },
        { title: "10.3 Reading from Files", xp: 100, status: "locked" },
        { title: "10.4 Writing to Files", xp: 100, status: "locked" },
        { title: "10.5 File Positioning Functions", xp: 110, status: "locked" },
        { title: "10.6 Binary File Operations", xp: 120, status: "locked" },
        { title: "10.7 Error Handling in File Operations", xp: 100, status: "locked" },
      ]
    },
    { 
      title: "Chapter 11: Preprocessor Directives", 
      xp: 550, 
      status: "locked",
      subchapters: [
        { title: "11.1 #include Directive", xp: 60, status: "locked" },
        { title: "11.2 #define and Macros", xp: 80, status: "locked" },
        { title: "11.3 Conditional Compilation", xp: 90, status: "locked" },
        { title: "11.4 #pragma Directive", xp: 70, status: "locked" },
        { title: "11.5 Predefined Macros", xp: 80, status: "locked" },
        { title: "11.6 Macro Functions", xp: 100, status: "locked" },
      ]
    },
    { 
      title: "Chapter 12: Advanced Concepts", 
      xp: 850, 
      status: "locked",
      subchapters: [
        { title: "12.1 Command Line Arguments", xp: 100, status: "locked" },
        { title: "12.2 Variable Arguments Functions", xp: 120, status: "locked" },
        { title: "12.3 Memory Management Best Practices", xp: 130, status: "locked" },
        { title: "12.4 Error Handling Techniques", xp: 110, status: "locked" },
        { title: "12.5 Building Multi-File Programs", xp: 140, status: "locked" },
        { title: "12.6 Debugging Techniques", xp: 120, status: "locked" },
        { title: "12.7 Code Optimization", xp: 130, status: "locked" },
      ]
    },
  ],
  cpp: [
    { 
      title: "Chapter 1: Introduction to C++", 
      xp: 500, 
      status: "completed",
      subchapters: [
        { title: "1.1 Evolution from C to C++", xp: 50, status: "completed" },
        { title: "1.2 Features of C++", xp: 60, status: "completed" },
        { title: "1.3 Setting Up C++ Environment", xp: 70, status: "completed" },
        { title: "1.4 Your First C++ Program", xp: 80, status: "completed" },
        { title: "1.5 Namespace Concept", xp: 90, status: "completed" },
        { title: "1.6 C++ vs C Differences", xp: 100, status: "completed" },
      ]
    },
    { 
      title: "Chapter 2: Object-Oriented Basics", 
      xp: 600, 
      status: "completed",
      subchapters: [
        { title: "2.1 Classes and Objects", xp: 80, status: "completed" },
        { title: "2.2 Access Specifiers", xp: 70, status: "completed" },
        { title: "2.3 Member Functions", xp: 90, status: "completed" },
        { title: "2.4 Constructors", xp: 100, status: "completed" },
        { title: "2.5 Destructors", xp: 90, status: "completed" },
        { title: "2.6 this Pointer", xp: 80, status: "completed" },
        { title: "2.7 Static Members", xp: 90, status: "completed" },
      ]
    },
    { 
      title: "Chapter 3: Encapsulation", 
      xp: 550, 
      status: "in-progress",
      subchapters: [
        { title: "3.1 Data Hiding Principles", xp: 70, status: "completed" },
        { title: "3.2 Getter and Setter Methods", xp: 80, status: "in-progress" },
        { title: "3.3 Friend Functions", xp: 90, status: "locked" },
        { title: "3.4 Friend Classes", xp: 90, status: "locked" },
        { title: "3.5 Abstraction Concepts", xp: 100, status: "locked" },
      ]
    },
    { 
      title: "Chapter 4: Inheritance", 
      xp: 700, 
      status: "locked",
      subchapters: [
        { title: "4.1 Types of Inheritance", xp: 90, status: "locked" },
        { title: "4.2 Single Inheritance", xp: 80, status: "locked" },
        { title: "4.3 Multiple Inheritance", xp: 100, status: "locked" },
        { title: "4.4 Multilevel Inheritance", xp: 100, status: "locked" },
        { title: "4.5 Hierarchical Inheritance", xp: 90, status: "locked" },
        { title: "4.6 Hybrid Inheritance", xp: 110, status: "locked" },
        { title: "4.7 Virtual Base Classes", xp: 130, status: "locked" },
      ]
    },
    { 
      title: "Chapter 5: Polymorphism", 
      xp: 750, 
      status: "locked",
      subchapters: [
        { title: "5.1 Function Overloading", xp: 90, status: "locked" },
        { title: "5.2 Operator Overloading", xp: 110, status: "locked" },
        { title: "5.3 Virtual Functions", xp: 120, status: "locked" },
        { title: "5.4 Pure Virtual Functions", xp: 130, status: "locked" },
        { title: "5.5 Abstract Classes", xp: 120, status: "locked" },
        { title: "5.6 Runtime Polymorphism", xp: 140, status: "locked" },
      ]
    },
    { 
      title: "Chapter 6: Templates", 
      xp: 700, 
      status: "locked",
      subchapters: [
        { title: "6.1 Function Templates", xp: 100, status: "locked" },
        { title: "6.2 Class Templates", xp: 120, status: "locked" },
        { title: "6.3 Template Specialization", xp: 130, status: "locked" },
        { title: "6.4 Template Parameters", xp: 110, status: "locked" },
        { title: "6.5 Variadic Templates", xp: 140, status: "locked" },
        { title: "6.6 Template Meta-programming", xp: 150, status: "locked" },
      ]
    },
    { 
      title: "Chapter 7: STL (Standard Template Library)", 
      xp: 800, 
      status: "locked",
      subchapters: [
        { title: "7.1 Introduction to STL", xp: 80, status: "locked" },
        { title: "7.2 Vectors", xp: 100, status: "locked" },
        { title: "7.3 Lists and Deques", xp: 110, status: "locked" },
        { title: "7.4 Sets and Maps", xp: 120, status: "locked" },
        { title: "7.5 Iterators", xp: 100, status: "locked" },
        { title: "7.6 Algorithms", xp: 130, status: "locked" },
        { title: "7.7 Function Objects", xp: 110, status: "locked" },
        { title: "7.8 STL Best Practices", xp: 100, status: "locked" },
      ]
    },
    { 
      title: "Chapter 8: Exception Handling", 
      xp: 600, 
      status: "locked",
      subchapters: [
        { title: "8.1 try-catch Blocks", xp: 80, status: "locked" },
        { title: "8.2 throw Statement", xp: 90, status: "locked" },
        { title: "8.3 Multiple Catch Blocks", xp: 100, status: "locked" },
        { title: "8.4 Rethrowing Exceptions", xp: 110, status: "locked" },
        { title: "8.5 Standard Exceptions", xp: 120, status: "locked" },
        { title: "8.6 Custom Exception Classes", xp: 130, status: "locked" },
      ]
    },
    { 
      title: "Chapter 9: File and Stream Handling", 
      xp: 650, 
      status: "locked",
      subchapters: [
        { title: "9.1 Stream Classes", xp: 80, status: "locked" },
        { title: "9.2 File Input/Output", xp: 100, status: "locked" },
        { title: "9.3 Binary File Operations", xp: 110, status: "locked" },
        { title: "9.4 String Streams", xp: 90, status: "locked" },
        { title: "9.5 Stream Manipulators", xp: 100, status: "locked" },
        { title: "9.6 Error Handling in Streams", xp: 110, status: "locked" },
        { title: "9.7 Custom Stream Manipulators", xp: 120, status: "locked" },
      ]
    },
    { 
      title: "Chapter 10: Smart Pointers", 
      xp: 700, 
      status: "locked",
      subchapters: [
        { title: "10.1 Memory Management Issues", xp: 90, status: "locked" },
        { title: "10.2 unique_ptr", xp: 110, status: "locked" },
        { title: "10.3 shared_ptr", xp: 120, status: "locked" },
        { title: "10.4 weak_ptr", xp: 130, status: "locked" },
        { title: "10.5 Custom Deleters", xp: 110, status: "locked" },
        { title: "10.6 RAII Pattern", xp: 140, status: "locked" },
      ]
    },
    { 
      title: "Chapter 11: Modern C++ Features", 
      xp: 750, 
      status: "locked",
      subchapters: [
        { title: "11.1 Lambda Expressions", xp: 120, status: "locked" },
        { title: "11.2 auto Keyword", xp: 90, status: "locked" },
        { title: "11.3 Range-based for Loop", xp: 100, status: "locked" },
        { title: "11.4 Move Semantics", xp: 140, status: "locked" },
        { title: "11.5 rvalue References", xp: 150, status: "locked" },
        { title: "11.6 constexpr", xp: 110, status: "locked" },
        { title: "11.7 nullptr", xp: 90, status: "locked" },
      ]
    },
    { 
      title: "Chapter 12: Multithreading", 
      xp: 850, 
      status: "locked",
      subchapters: [
        { title: "12.1 Thread Creation", xp: 110, status: "locked" },
        { title: "12.2 Thread Synchronization", xp: 130, status: "locked" },
        { title: "12.3 Mutexes and Locks", xp: 140, status: "locked" },
        { title: "12.4 Condition Variables", xp: 150, status: "locked" },
        { title: "12.5 async and future", xp: 160, status: "locked" },
        { title: "12.6 Thread-safe Data Structures", xp: 160, status: "locked" },
      ]
    },
  ],
  python: [
    { 
      title: "Chapter 1: Python Fundamentals", 
      xp: 500, 
      status: "completed",
      subchapters: [
        { title: "1.1 Introduction to Python", xp: 50, status: "completed" },
        { title: "1.2 Installing Python and IDE Setup", xp: 60, status: "completed" },
        { title: "1.3 Your First Python Program", xp: 70, status: "completed" },
        { title: "1.4 Python Syntax and Indentation", xp: 80, status: "completed" },
        { title: "1.5 Variables and Data Types", xp: 90, status: "completed" },
        { title: "1.6 Comments and Documentation", xp: 60, status: "completed" },
      ]
    },
    { 
      title: "Chapter 2: Data Structures", 
      xp: 650, 
      status: "completed",
      subchapters: [
        { title: "2.1 Lists and List Comprehension", xp: 90, status: "completed" },
        { title: "2.2 Tuples", xp: 80, status: "completed" },
        { title: "2.3 Sets", xp: 90, status: "completed" },
        { title: "2.4 Dictionaries", xp: 100, status: "completed" },
        { title: "2.5 Strings and String Methods", xp: 110, status: "completed" },
        { title: "2.6 Collections Module", xp: 120, status: "completed" },
        { title: "2.7 Arrays Module", xp: 100, status: "completed" },
      ]
    },
    { 
      title: "Chapter 3: Control Flow", 
      xp: 550, 
      status: "in-progress",
      subchapters: [
        { title: "3.1 if-elif-else Statements", xp: 70, status: "completed" },
        { title: "3.2 for Loops", xp: 80, status: "in-progress" },
        { title: "3.3 while Loops", xp: 80, status: "locked" },
        { title: "3.4 break and continue", xp: 70, status: "locked" },
        { title: "3.5 pass Statement", xp: 60, status: "locked" },
        { title: "3.6 Nested Loops", xp: 90, status: "locked" },
        { title: "3.7 Loop else Clause", xp: 80, status: "locked" },
      ]
    },
    { 
      title: "Chapter 4: Functions", 
      xp: 600, 
      status: "locked",
      subchapters: [
        { title: "4.1 Defining Functions", xp: 80, status: "locked" },
        { title: "4.2 Function Arguments", xp: 90, status: "locked" },
        { title: "4.3 Default and Keyword Arguments", xp: 100, status: "locked" },
        { title: "4.4 Variable-length Arguments", xp: 110, status: "locked" },
        { title: "4.5 Lambda Functions", xp: 100, status: "locked" },
        { title: "4.6 Recursive Functions", xp: 120, status: "locked" },
      ]
    },
    { 
      title: "Chapter 5: Object-Oriented Python", 
      xp: 750, 
      status: "locked",
      subchapters: [
        { title: "5.1 Classes and Objects", xp: 100, status: "locked" },
        { title: "5.2 __init__ Constructor", xp: 90, status: "locked" },
        { title: "5.3 Instance and Class Variables", xp: 110, status: "locked" },
        { title: "5.4 Inheritance", xp: 130, status: "locked" },
        { title: "5.5 Method Overriding", xp: 120, status: "locked" },
        { title: "5.6 Magic Methods", xp: 140, status: "locked" },
        { title: "5.7 Property Decorators", xp: 130, status: "locked" },
      ]
    },
    { 
      title: "Chapter 6: Modules and Packages", 
      xp: 600, 
      status: "locked",
      subchapters: [
        { title: "6.1 Creating Modules", xp: 80, status: "locked" },
        { title: "6.2 Importing Modules", xp: 90, status: "locked" },
        { title: "6.3 Standard Library Modules", xp: 110, status: "locked" },
        { title: "6.4 Creating Packages", xp: 120, status: "locked" },
        { title: "6.5 __init__.py Files", xp: 100, status: "locked" },
        { title: "6.6 Virtual Environments", xp: 100, status: "locked" },
      ]
    },
    { 
      title: "Chapter 7: File Handling", 
      xp: 550, 
      status: "locked",
      subchapters: [
        { title: "7.1 Opening and Closing Files", xp: 70, status: "locked" },
        { title: "7.2 Reading from Files", xp: 90, status: "locked" },
        { title: "7.3 Writing to Files", xp: 90, status: "locked" },
        { title: "7.4 with Statement", xp: 100, status: "locked" },
        { title: "7.5 File Modes", xp: 80, status: "locked" },
        { title: "7.6 Working with JSON", xp: 120, status: "locked" },
      ]
    },
    { 
      title: "Chapter 8: Exception Handling", 
      xp: 600, 
      status: "locked",
      subchapters: [
        { title: "8.1 try-except Blocks", xp: 80, status: "locked" },
        { title: "8.2 Multiple except Clauses", xp: 90, status: "locked" },
        { title: "8.3 else and finally Clauses", xp: 100, status: "locked" },
        { title: "8.4 Raising Exceptions", xp: 110, status: "locked" },
        { title: "8.5 Custom Exceptions", xp: 120, status: "locked" },
        { title: "8.6 Exception Chaining", xp: 100, status: "locked" },
      ]
    },
    { 
      title: "Chapter 9: Advanced Topics", 
      xp: 750, 
      status: "locked",
      subchapters: [
        { title: "9.1 Decorators", xp: 130, status: "locked" },
        { title: "9.2 Generators", xp: 140, status: "locked" },
        { title: "9.3 Iterators", xp: 120, status: "locked" },
        { title: "9.4 Context Managers", xp: 130, status: "locked" },
        { title: "9.5 List/Dict/Set Comprehensions", xp: 110, status: "locked" },
        { title: "9.6 Regular Expressions", xp: 140, status: "locked" },
        { title: "9.7 Type Hints", xp: 100, status: "locked" },
      ]
    },
    { 
      title: "Chapter 10: Working with APIs", 
      xp: 700, 
      status: "locked",
      subchapters: [
        { title: "10.1 HTTP Requests with requests", xp: 110, status: "locked" },
        { title: "10.2 Parsing JSON Responses", xp: 100, status: "locked" },
        { title: "10.3 REST API Basics", xp: 130, status: "locked" },
        { title: "10.4 Authentication Methods", xp: 140, status: "locked" },
        { title: "10.5 Error Handling in APIs", xp: 120, status: "locked" },
        { title: "10.6 Creating Simple APIs with Flask", xp: 150, status: "locked" },
      ]
    },
    { 
      title: "Chapter 11: Testing and Debugging", 
      xp: 650, 
      status: "locked",
      subchapters: [
        { title: "11.1 unittest Framework", xp: 110, status: "locked" },
        { title: "11.2 pytest Basics", xp: 120, status: "locked" },
        { title: "11.3 Test-Driven Development", xp: 130, status: "locked" },
        { title: "11.4 Debugging with pdb", xp: 100, status: "locked" },
        { title: "11.5 Logging", xp: 110, status: "locked" },
        { title: "11.6 Code Profiling", xp: 130, status: "locked" },
      ]
    },
  ],
  dsa: [
    { 
      title: "Chapter 1: Introduction to DSA", 
      xp: 500, 
      status: "completed",
      subchapters: [
        { title: "1.1 What are Data Structures?", xp: 60, status: "completed" },
        { title: "1.2 What are Algorithms?", xp: 60, status: "completed" },
        { title: "1.3 Time Complexity Basics", xp: 80, status: "completed" },
        { title: "1.4 Space Complexity", xp: 70, status: "completed" },
        { title: "1.5 Big O Notation", xp: 90, status: "completed" },
        { title: "1.6 Algorithm Analysis", xp: 100, status: "completed" },
      ]
    },
    { 
      title: "Chapter 2: Arrays", 
      xp: 600, 
      status: "completed",
      subchapters: [
        { title: "2.1 Array Basics", xp: 70, status: "completed" },
        { title: "2.2 Array Operations", xp: 80, status: "completed" },
        { title: "2.3 Two Pointer Technique", xp: 100, status: "completed" },
        { title: "2.4 Sliding Window", xp: 110, status: "completed" },
        { title: "2.5 Kadane's Algorithm", xp: 120, status: "completed" },
        { title: "2.6 Array Rotation", xp: 90, status: "completed" },
        { title: "2.7 2D Arrays", xp: 100, status: "completed" },
      ]
    },
    { 
      title: "Chapter 3: Linked Lists", 
      xp: 700, 
      status: "in-progress",
      subchapters: [
        { title: "3.1 Singly Linked Lists", xp: 90, status: "completed" },
        { title: "3.2 Doubly Linked Lists", xp: 100, status: "in-progress" },
        { title: "3.3 Circular Linked Lists", xp: 110, status: "locked" },
        { title: "3.4 Fast and Slow Pointers", xp: 120, status: "locked" },
        { title: "3.5 Reversing Linked Lists", xp: 130, status: "locked" },
        { title: "3.6 Detecting Cycles", xp: 140, status: "locked" },
      ]
    },
    { 
      title: "Chapter 4: Stacks", 
      xp: 550, 
      status: "locked",
      subchapters: [
        { title: "4.1 Stack Basics", xp: 80, status: "locked" },
        { title: "4.2 Stack Implementation", xp: 90, status: "locked" },
        { title: "4.3 Expression Evaluation", xp: 110, status: "locked" },
        { title: "4.4 Balanced Parentheses", xp: 100, status: "locked" },
        { title: "4.5 Next Greater Element", xp: 120, status: "locked" },
        { title: "4.6 Stock Span Problem", xp: 110, status: "locked" },
      ]
    },
    { 
      title: "Chapter 5: Queues", 
      xp: 600, 
      status: "locked",
      subchapters: [
        { title: "5.1 Queue Basics", xp: 80, status: "locked" },
        { title: "5.2 Circular Queue", xp: 100, status: "locked" },
        { title: "5.3 Deque (Double-ended Queue)", xp: 110, status: "locked" },
        { title: "5.4 Priority Queue", xp: 120, status: "locked" },
        { title: "5.5 Queue using Stacks", xp: 110, status: "locked" },
        { title: "5.6 Sliding Window Maximum", xp: 130, status: "locked" },
      ]
    },
    { 
      title: "Chapter 6: Trees", 
      xp: 800, 
      status: "locked",
      subchapters: [
        { title: "6.1 Binary Trees Basics", xp: 100, status: "locked" },
        { title: "6.2 Tree Traversals", xp: 120, status: "locked" },
        { title: "6.3 Binary Search Trees", xp: 140, status: "locked" },
        { title: "6.4 AVL Trees", xp: 160, status: "locked" },
        { title: "6.5 Heaps", xp: 140, status: "locked" },
        { title: "6.6 Trie Data Structure", xp: 150, status: "locked" },
        { title: "6.7 Segment Trees", xp: 170, status: "locked" },
      ]
    },
    { 
      title: "Chapter 7: Graphs", 
      xp: 850, 
      status: "locked",
      subchapters: [
        { title: "7.1 Graph Representation", xp: 110, status: "locked" },
        { title: "7.2 BFS (Breadth-First Search)", xp: 130, status: "locked" },
        { title: "7.3 DFS (Depth-First Search)", xp: 130, status: "locked" },
        { title: "7.4 Dijkstra's Algorithm", xp: 160, status: "locked" },
        { title: "7.5 Bellman-Ford Algorithm", xp: 150, status: "locked" },
        { title: "7.6 Topological Sort", xp: 140, status: "locked" },
        { title: "7.7 Union-Find", xp: 130, status: "locked" },
      ]
    },
    { 
      title: "Chapter 8: Hashing", 
      xp: 650, 
      status: "locked",
      subchapters: [
        { title: "8.1 Hash Table Basics", xp: 90, status: "locked" },
        { title: "8.2 Hash Functions", xp: 100, status: "locked" },
        { title: "8.3 Collision Resolution", xp: 110, status: "locked" },
        { title: "8.4 HashMaps and HashSets", xp: 120, status: "locked" },
        { title: "8.5 Two Sum Problem", xp: 100, status: "locked" },
        { title: "8.6 Longest Consecutive Sequence", xp: 130, status: "locked" },
      ]
    },
    { 
      title: "Chapter 9: Sorting Algorithms", 
      xp: 750, 
      status: "locked",
      subchapters: [
        { title: "9.1 Bubble Sort", xp: 80, status: "locked" },
        { title: "9.2 Selection Sort", xp: 80, status: "locked" },
        { title: "9.3 Insertion Sort", xp: 90, status: "locked" },
        { title: "9.4 Merge Sort", xp: 130, status: "locked" },
        { title: "9.5 Quick Sort", xp: 140, status: "locked" },
        { title: "9.6 Heap Sort", xp: 120, status: "locked" },
        { title: "9.7 Counting and Radix Sort", xp: 110, status: "locked" },
      ]
    },
    { 
      title: "Chapter 10: Searching Algorithms", 
      xp: 600, 
      status: "locked",
      subchapters: [
        { title: "10.1 Linear Search", xp: 70, status: "locked" },
        { title: "10.2 Binary Search", xp: 100, status: "locked" },
        { title: "10.3 Binary Search Variations", xp: 120, status: "locked" },
        { title: "10.4 Ternary Search", xp: 110, status: "locked" },
        { title: "10.5 Search in Rotated Array", xp: 130, status: "locked" },
        { title: "10.6 Search in 2D Matrix", xp: 110, status: "locked" },
      ]
    },
    { 
      title: "Chapter 11: Dynamic Programming", 
      xp: 900, 
      status: "locked",
      subchapters: [
        { title: "11.1 Introduction to DP", xp: 120, status: "locked" },
        { title: "11.2 Fibonacci and Memoization", xp: 130, status: "locked" },
        { title: "11.3 0/1 Knapsack Problem", xp: 160, status: "locked" },
        { title: "11.4 Longest Common Subsequence", xp: 150, status: "locked" },
        { title: "11.5 Edit Distance", xp: 170, status: "locked" },
        { title: "11.6 Matrix Chain Multiplication", xp: 180, status: "locked" },
        { title: "11.7 DP on Trees", xp: 190, status: "locked" },
      ]
    },
    { 
      title: "Chapter 12: Greedy Algorithms", 
      xp: 700, 
      status: "locked",
      subchapters: [
        { title: "12.1 Greedy Approach Basics", xp: 100, status: "locked" },
        { title: "12.2 Activity Selection", xp: 110, status: "locked" },
        { title: "12.3 Huffman Coding", xp: 140, status: "locked" },
        { title: "12.4 Job Sequencing", xp: 120, status: "locked" },
        { title: "12.5 Fractional Knapsack", xp: 130, status: "locked" },
        { title: "12.6 Minimum Spanning Tree", xp: 150, status: "locked" },
      ]
    },
    { 
      title: "Chapter 13: Backtracking", 
      xp: 750, 
      status: "locked",
      subchapters: [
        { title: "13.1 Backtracking Basics", xp: 110, status: "locked" },
        { title: "13.2 N-Queens Problem", xp: 150, status: "locked" },
        { title: "13.3 Sudoku Solver", xp: 160, status: "locked" },
        { title: "13.4 Permutations and Combinations", xp: 140, status: "locked" },
        { title: "13.5 Subset Sum Problem", xp: 130, status: "locked" },
        { title: "13.6 Hamiltonian Path", xp: 170, status: "locked" },
      ]
    },
  ],
  oop: [
    { 
      title: "Chapter 1: Introduction to OOP", 
      xp: 500, 
      status: "completed",
      subchapters: [
        { title: "1.1 What is OOP?", xp: 60, status: "completed" },
        { title: "1.2 Procedural vs Object-Oriented", xp: 70, status: "completed" },
        { title: "1.3 Benefits of OOP", xp: 80, status: "completed" },
        { title: "1.4 OOP Principles Overview", xp: 90, status: "completed" },
        { title: "1.5 Real-world OOP Examples", xp: 100, status: "completed" },
      ]
    },
    { 
      title: "Chapter 2: Classes and Objects", 
      xp: 600, 
      status: "completed",
      subchapters: [
        { title: "2.1 Defining Classes", xp: 80, status: "completed" },
        { title: "2.2 Creating Objects", xp: 90, status: "completed" },
        { title: "2.3 Attributes and Methods", xp: 100, status: "completed" },
        { title: "2.4 Constructor and Destructor", xp: 110, status: "completed" },
        { title: "2.5 Instance vs Class Variables", xp: 100, status: "completed" },
        { title: "2.6 Method Types", xp: 90, status: "completed" },
      ]
    },
    { 
      title: "Chapter 3: Encapsulation", 
      xp: 650, 
      status: "in-progress",
      subchapters: [
        { title: "3.1 Data Hiding Concept", xp: 90, status: "completed" },
        { title: "3.2 Access Modifiers", xp: 100, status: "in-progress" },
        { title: "3.3 Getters and Setters", xp: 110, status: "locked" },
        { title: "3.4 Property Decorators", xp: 120, status: "locked" },
        { title: "3.5 Encapsulation Best Practices", xp: 130, status: "locked" },
        { title: "3.6 Read-only Properties", xp: 100, status: "locked" },
      ]
    },
    { 
      title: "Chapter 4: Abstraction", 
      xp: 600, 
      status: "locked",
      subchapters: [
        { title: "4.1 Abstraction Principles", xp: 90, status: "locked" },
        { title: "4.2 Abstract Classes", xp: 110, status: "locked" },
        { title: "4.3 Abstract Methods", xp: 120, status: "locked" },
        { title: "4.4 Interfaces", xp: 130, status: "locked" },
        { title: "4.5 Abstract vs Concrete Classes", xp: 100, status: "locked" },
        { title: "4.6 Real-world Abstraction", xp: 110, status: "locked" },
      ]
    },
    { 
      title: "Chapter 5: Inheritance", 
      xp: 700, 
      status: "locked",
      subchapters: [
        { title: "5.1 Inheritance Basics", xp: 100, status: "locked" },
        { title: "5.2 Single Inheritance", xp: 90, status: "locked" },
        { title: "5.3 Multiple Inheritance", xp: 120, status: "locked" },
        { title: "5.4 Multilevel Inheritance", xp: 110, status: "locked" },
        { title: "5.5 super() Keyword", xp: 100, status: "locked" },
        { title: "5.6 Method Resolution Order", xp: 130, status: "locked" },
        { title: "5.7 Inheritance Best Practices", xp: 120, status: "locked" },
      ]
    },
    { 
      title: "Chapter 6: Polymorphism", 
      xp: 750, 
      status: "locked",
      subchapters: [
        { title: "6.1 Polymorphism Concept", xp: 100, status: "locked" },
        { title: "6.2 Method Overloading", xp: 120, status: "locked" },
        { title: "6.3 Method Overriding", xp: 130, status: "locked" },
        { title: "6.4 Operator Overloading", xp: 140, status: "locked" },
        { title: "6.5 Duck Typing", xp: 110, status: "locked" },
        { title: "6.6 Runtime Polymorphism", xp: 150, status: "locked" },
      ]
    },
    { 
      title: "Chapter 7: Composition and Aggregation", 
      xp: 650, 
      status: "locked",
      subchapters: [
        { title: "7.1 Composition vs Inheritance", xp: 100, status: "locked" },
        { title: "7.2 Has-A Relationship", xp: 110, status: "locked" },
        { title: "7.3 Aggregation", xp: 120, status: "locked" },
        { title: "7.4 Composition Patterns", xp: 130, status: "locked" },
        { title: "7.5 Favor Composition over Inheritance", xp: 140, status: "locked" },
      ]
    },
    { 
      title: "Chapter 8: Design Patterns", 
      xp: 800, 
      status: "locked",
      subchapters: [
        { title: "8.1 Introduction to Design Patterns", xp: 110, status: "locked" },
        { title: "8.2 Singleton Pattern", xp: 130, status: "locked" },
        { title: "8.3 Factory Pattern", xp: 140, status: "locked" },
        { title: "8.4 Observer Pattern", xp: 150, status: "locked" },
        { title: "8.5 Strategy Pattern", xp: 140, status: "locked" },
        { title: "8.6 Decorator Pattern", xp: 130, status: "locked" },
      ]
    },
    { 
      title: "Chapter 9: SOLID Principles", 
      xp: 700, 
      status: "locked",
      subchapters: [
        { title: "9.1 Single Responsibility Principle", xp: 120, status: "locked" },
        { title: "9.2 Open-Closed Principle", xp: 130, status: "locked" },
        { title: "9.3 Liskov Substitution Principle", xp: 140, status: "locked" },
        { title: "9.4 Interface Segregation Principle", xp: 130, status: "locked" },
        { title: "9.5 Dependency Inversion Principle", xp: 140, status: "locked" },
        { title: "9.6 Applying SOLID in Practice", xp: 150, status: "locked" },
      ]
    },
    { 
      title: "Chapter 10: Exception Handling in OOP", 
      xp: 600, 
      status: "locked",
      subchapters: [
        { title: "10.1 Exception Basics", xp: 90, status: "locked" },
        { title: "10.2 Custom Exception Classes", xp: 110, status: "locked" },
        { title: "10.3 Exception Hierarchies", xp: 120, status: "locked" },
        { title: "10.4 Context Managers", xp: 130, status: "locked" },
        { title: "10.5 Error Handling Best Practices", xp: 150, status: "locked" },
      ]
    },
  ]
};

export default function LearningScreen({ onOpenChat }: LearningScreenProps) {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [expandedChapters, setExpandedChapters] = useState<Set<number>>(new Set());
  const [showUnlockAnimation, setShowUnlockAnimation] = useState(false);
  const [unlockedContent, setUnlockedContent] = useState("");
  const { setLastActiveSubject, soundEnabled, toggleSound } = useLearning();

  // User stats (in real app, would come from state management)
  const userXP = 8750;
  const dailyStreak = 15;

  const handleSubjectSelect = (subjectId: string) => {
    setSelectedSubject(subjectId);
    setExpandedChapters(new Set());
    
    // Update last active subject
    const subject = subjects.find(s => s.id === subjectId);
    if (subject) {
      setLastActiveSubject({
        id: subject.id,
        name: subject.name,
        icon: subject.icon,
        progress: subject.progress,
        lastTopic: "Current Chapter",
        color: subject.color
      });
    }
  };

  const handleBackToSubjects = () => {
    setSelectedSubject(null);
  };

  const toggleChapter = (index: number) => {
    const newExpanded = new Set(expandedChapters);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedChapters(newExpanded);
  };

  const handleCompleteSubchapter = (chapterTitle: string, subchapterTitle: string, xp: number) => {
    // Play unlock sound
    playUnlockSound(soundEnabled);
    
    // Show animation with confetti
    setUnlockedContent(`${subchapterTitle} - Earned ${xp} XP!`);
    setShowUnlockAnimation(true);
    setTimeout(() => setShowUnlockAnimation(false), 3000);
    
    // Update last active subject with current topic
    if (selectedSubject) {
      const subject = subjects.find(s => s.id === selectedSubject);
      if (subject) {
        setLastActiveSubject({
          id: subject.id,
          name: subject.name,
          icon: subject.icon,
          progress: subject.progress,
          lastTopic: subchapterTitle,
          color: subject.color
        });
      }
    }
  };

  // Subject Selection View
  if (!selectedSubject) {
    return (
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Stats Bar */}
        <div className="flex items-center justify-between bg-white dark:bg-card rounded-2xl p-4 shadow-lg border-2 border-[#40C4FF]/20">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#00C853] to-[#00E676] rounded-xl text-white font-bold">
              <Zap className="w-5 h-5" />
              <span>{userXP.toLocaleString()} XP</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FF4081] to-[#F50057] rounded-xl text-white font-bold">
              <Flame className="w-5 h-5" />
              <span>{dailyStreak} Day Streak</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleSound}
              className="flex items-center gap-2"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden sm:inline">{soundEnabled ? "Sound On" : "Sound Off"}</span>
            </Button>
            <Badge className="gradient-sky border-0 text-white text-lg px-4 py-2">
              <Award className="w-5 h-5 mr-2" />
              Algorithm Apprentice
            </Badge>
          </div>
        </div>

        {/* Banner */}
        <Card className="p-6 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 border-2 border-[#40C4FF]/30">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-[#FFD700]" />
            <p className="text-lg font-semibold">
              🎯 Earn XP by completing lessons and quizzes. Master all 5 subjects to level up!
            </p>
          </div>
        </Card>

        {/* Title */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#40C4FF] to-[#00C853] bg-clip-text text-transparent">
            Select a Subject to Begin Learning
          </h1>
          <p className="text-muted-foreground text-lg">
            Choose from our comprehensive Computer Science curriculum
          </p>
        </div>

        {/* Subject Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <Card
              key={subject.id}
              className={`p-6 bg-gradient-to-br ${subject.color} border-2 ${subject.borderColor} hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer group`}
              onClick={() => handleSubjectSelect(subject.id)}
            >
              <div className="space-y-4">
                {/* Icon and Title */}
                <div className="flex items-center gap-3">
                  <div className="text-5xl">{subject.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold group-hover:scale-105 transition-transform">
                      {subject.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {subject.modules} Chapters
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold">Progress</span>
                    <span className="font-bold text-[#00C853]">{subject.progress}%</span>
                  </div>
                  <Progress value={subject.progress} className="h-3 bg-white" />
                </div>

                {/* Status Badges */}
                <div className="flex gap-2">
                  {subject.progress === 0 && (
                    <Badge className="bg-blue-500 hover:bg-blue-600 text-white border-0">
                      Start Learning
                    </Badge>
                  )}
                  {subject.progress > 0 && subject.progress < 100 && (
                    <Badge className="gradient-sky border-0 text-white">
                      In Progress
                    </Badge>
                  )}
                  {subject.progress === 100 && (
                    <Badge className="gradient-fresh border-0 text-white">
                      ✓ Completed
                    </Badge>
                  )}
                </div>

                {/* Button */}
                <Button className="w-full gradient-purple border-0 text-white font-semibold group-hover:scale-105 transition-all">
                  {subject.progress === 0 ? "Start Learning" : "Continue Learning"} →
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Floating AI Chat Button */}
        <button
          onClick={onOpenChat}
          className="fixed bottom-8 right-8 w-16 h-16 gradient-purple rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all glow-purple animate-bounce z-50"
        >
          <MessageSquare className="w-7 h-7 text-white" />
        </button>
      </div>
    );
  }

  // Module View (when subject is selected)
  const currentSubject = subjects.find(s => s.id === selectedSubject)!;
  const modules = moduleData[selectedSubject] || [];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Unlock Animation */}
      {showUnlockAnimation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-in fade-in duration-300">
          <Card className="p-8 bg-gradient-to-br from-[#FFD700] via-[#FFA500] to-[#FF6B6B] border-4 border-white shadow-2xl animate-in zoom-in duration-500">
            <div className="text-center space-y-4">
              <div className="text-6xl animate-bounce">🎉</div>
              <h2 className="text-3xl font-bold text-white">Congratulations!</h2>
              <p className="text-xl text-white font-semibold">{unlockedContent}</p>
              <div className="flex justify-center gap-2">
                <Star className="w-8 h-8 text-white animate-pulse" />
                <Star className="w-8 h-8 text-white animate-pulse delay-75" />
                <Star className="w-8 h-8 text-white animate-pulse delay-150" />
              </div>
              <p className="text-white text-lg font-bold">🔓 Next Topic Unlocked!</p>
            </div>
          </Card>
        </div>
      )}

      {/* Top Stats Bar */}
      <div className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-lg border-2 border-[#40C4FF]/20">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#00C853] to-[#00E676] rounded-xl text-white font-bold">
            <Zap className="w-5 h-5" />
            <span>{userXP.toLocaleString()} XP</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FF4081] to-[#F50057] rounded-xl text-white font-bold">
            <Flame className="w-5 h-5" />
            <span>{dailyStreak} Day Streak</span>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <Button
        variant="outline"
        onClick={handleBackToSubjects}
        className="hover:scale-105 transition-all"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Subjects
      </Button>

      {/* Subject Header */}
      <Card className={`p-6 bg-gradient-to-br ${currentSubject.color} border-2 ${currentSubject.borderColor}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-6xl">{currentSubject.icon}</div>
            <div>
              <h2 className="text-3xl font-bold">{currentSubject.name}</h2>
              <p className="text-muted-foreground">
                {currentSubject.modules} chapters • {currentSubject.completedModules} completed
              </p>
            </div>
          </div>
          <Badge className="gradient-gold border-0 text-white text-lg px-4 py-2">
            <Award className="w-5 h-5 mr-2" />
            {currentSubject.progress}% Complete
          </Badge>
        </div>
        <Progress value={currentSubject.progress} className="h-3 bg-white mt-4" />
      </Card>

      {/* Modules List */}
      <div className="space-y-4">
        {modules.map((module, idx) => (
          <Card
            key={idx}
            className={`transition-all ${
              module.status === "locked" 
                ? "opacity-50 bg-gray-50 relative" 
                : "hover:shadow-lg"
            }`}
          >
            {/* Locked Overlay */}
            {module.status === "locked" && (
              <div className="absolute inset-0 bg-gray-900/5 rounded-lg flex items-center justify-center pointer-events-none">
                <div className="bg-white/90 px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                  <Lock className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-semibold text-gray-700">Complete previous lesson to unlock</span>
                </div>
              </div>
            )}

            {/* Chapter Header - Clickable */}
            <div 
              className={`p-6 ${module.status !== "locked" ? "cursor-pointer" : "cursor-not-allowed"}`}
              onClick={() => module.status !== "locked" && toggleChapter(idx)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                    module.status === "completed" 
                      ? "bg-gradient-to-br from-[#00C853] to-[#00E676]" 
                      : module.status === "in-progress"
                      ? "bg-gradient-to-br from-[#40C4FF] to-[#80D8FF]"
                      : "bg-gray-400"
                  }`}>
                    {module.status === "locked" ? <Lock className="w-6 h-6" /> : idx + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{module.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge 
                        className={`border-0 text-white ${
                          module.status === "completed" 
                            ? "gradient-fresh" 
                            : module.status === "in-progress"
                            ? "gradient-sky"
                            : "bg-gray-400"
                        }`}
                      >
                        {module.status === "completed" && <><CheckCircle className="w-3 h-3 mr-1" /> Completed</>}
                        {module.status === "in-progress" && <><Zap className="w-3 h-3 mr-1" /> In Progress</>}
                        {module.status === "locked" && <><Lock className="w-3 h-3 mr-1" /> Locked</>}
                      </Badge>
                      <Badge className="gradient-gold border-0 text-white">
                        +{module.xp} XP Total
                      </Badge>
                      <Badge variant="outline">
                        {module.subchapters.length} Topics
                      </Badge>
                    </div>
                  </div>
                </div>
                {module.status !== "locked" && (
                  expandedChapters.has(idx) 
                    ? <ChevronDown className="w-6 h-6 text-muted-foreground" />
                    : <ChevronRight className="w-6 h-6 text-muted-foreground" />
                )}
              </div>
            </div>

            {/* Subchapters - Expandable */}
            {expandedChapters.has(idx) && module.status !== "locked" && (
              <div className="px-6 pb-6 space-y-3 border-t pt-4">
                <h4 className="font-semibold text-sm text-muted-foreground mb-3">CHAPTER TOPICS:</h4>
                {module.subchapters.map((subchapter, subIdx) => (
                  <Card 
                    key={subIdx} 
                    className={`p-4 relative ${
                      subchapter.status === "locked" 
                        ? "bg-gray-50 opacity-60" 
                        : "hover:scale-[1.02] hover:shadow-md transition-all cursor-pointer bg-white"
                    }`}
                  >
                    {/* Locked tooltip for subchapters */}
                    {subchapter.status === "locked" && (
                      <div className="absolute top-2 right-2 bg-gray-800 text-white text-xs px-2 py-1 rounded-md flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        Complete previous topic
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          subchapter.status === "completed" 
                            ? "bg-[#00C853] text-white" 
                            : subchapter.status === "in-progress"
                            ? "bg-[#40C4FF] text-white"
                            : "bg-gray-300 text-gray-600"
                        }`}>
                          {subchapter.status === "completed" ? "✓" : subchapter.status === "locked" ? "🔒" : subIdx + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold">{subchapter.title}</p>
                        </div>
                        <Badge variant="outline" className="text-xs font-bold">
                          +{subchapter.xp} XP
                        </Badge>
                      </div>
                      {subchapter.status !== "locked" && (
                        <div className="flex gap-2 ml-3">
                          <Button 
                            size="sm" 
                            className="gradient-sky border-0 text-white text-xs hover:scale-110 transition-all"
                            onClick={() => handleCompleteSubchapter(module.title, subchapter.title, subchapter.xp)}
                          >
                            <PlayCircle className="w-3 h-3 mr-1" />
                            Watch
                          </Button>
                          <Button 
                            size="sm" 
                            className="gradient-fresh border-0 text-white text-xs hover:scale-110 transition-all"
                          >
                            <Code className="w-3 h-3 mr-1" />
                            Practice
                          </Button>
                          <Button 
                            size="sm" 
                            className="gradient-purple border-0 text-white text-xs hover:scale-110 transition-all"
                          >
                            <Brain className="w-3 h-3 mr-1" />
                            Quiz
                          </Button>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Floating AI Chat Button */}
      <button
        onClick={onOpenChat}
        className="fixed bottom-8 right-8 w-16 h-16 gradient-purple rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all glow-purple animate-bounce z-50"
      >
        <MessageSquare className="w-7 h-7 text-white" />
      </button>
    </div>
  );
}