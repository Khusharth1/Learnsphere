export type ItemStatus = "Unlocked" | "In Progress" | "Completed";
export type ModuleStatus = ItemStatus; // Back-compat for StatusBadge and ModuleCard

export interface Subchapter {
  id: string;
  title: string;
  xp: number;
  status: ItemStatus;
  progress: number; // 0-100
}

export interface Chapter {
  id: string;
  title: string;
  description?: string;
  status: ItemStatus;
  progress: number; // derived from subchapters
  subchapters: Subchapter[];
}

export interface Subject {
  id: string;
  name: string;
  icon: string; // iconify name
  progress: number; // derived from chapters
  chapters: Chapter[];
}

// Legacy type names kept for compatibility with existing imports
export type SubjectItem = Subject;

export interface ModuleItem {
  id: string;
  title: string;
  xp: number;
  status: ModuleStatus;
  progress: number; // 0-100
}

// Helpers to compute progress
const computeChapterProgress = (subchapters: Subchapter[]): number => {
  if (subchapters.length === 0) return 0;
  const sum = subchapters.reduce((acc, s) => acc + Math.max(0, Math.min(100, s.progress)), 0);
  return Math.round(sum / subchapters.length);
};

const computeSubjectProgress = (chapters: Chapter[]): number => {
  if (chapters.length === 0) return 0;
  const sum = chapters.reduce((acc, c) => acc + Math.max(0, Math.min(100, c.progress)), 0);
  return Math.round(sum / chapters.length);
};

// Utility to build subchapters with varying status/progress
const makeSubchapters = (
  subjectId: string,
  chapterIndex: number,
  topics: string[],
  completedCount = 2,
  inProgressCount = 2
): Subchapter[] => {
  return topics.map((title, idx) => {
    let status: ItemStatus = "Unlocked";
    let progress = 0;
    if (idx < completedCount) {
      status = "Completed";
      progress = 100;
    } else if (idx < completedCount + inProgressCount) {
      status = "In Progress";
      // Vary progress between 25 and 75
      progress = 25 + ((idx - completedCount) * 25);
    }
    const xp = 20 + (idx % 5) * 10; // 20,30,40,50,60...
    return {
      id: `${subjectId}-ch-${String(chapterIndex + 1).padStart(2, "0")}-s-${String(idx + 1).padStart(2, "0")}`,
      title,
      xp,
      status,
      progress,
    } as Subchapter;
  });
};

const buildChapter = (
  subjectId: string,
  index: number,
  title: string,
  topics: string[]
): Chapter => {
  const subchapters = makeSubchapters(subjectId, index, topics);
  const progress = computeChapterProgress(subchapters);
  let status: ItemStatus = "Unlocked";
  if (progress === 100) status = "Completed";
  else if (progress > 0) status = "In Progress";
  return {
    id: `${subjectId}-ch-${String(index + 1).padStart(2, "0")}`,
    title,
    status,
    progress,
    subchapters,
  } as Chapter;
};

// Chapters and topics per subject
const pythonChapters = [
  { title: "Getting Started", topics: ["Why Python", "Install & Setup", "Hello World", "Running Scripts", "Interpreter vs. IDE", "Comments & Style"] },
  { title: "Variables & Types", topics: ["Numbers", "Strings", "Booleans", "Type Casting", "None & Truthiness", "Input/Output"] },
  { title: "Control Flow", topics: ["if/elif/else", "match/case", "for loops", "while loops", "break/continue", "Comprehensions"] },
  { title: "Functions", topics: ["Defining Functions", "Parameters & Args", "Return Values", "Scope & Globals", "Lambda", "Recursion"] },
  { title: "Data Structures", topics: ["Lists", "Tuples", "Sets", "Dictionaries", "Nested Structures", "Common Ops"] },
  { title: "Strings & Files", topics: ["String Methods", "Formatting", "File Read", "File Write", "Paths", "CSV/JSON Basics"] },
  { title: "Error Handling", topics: ["try/except", "finally", "Raising Errors", "Custom Exceptions", "with & Context", "Debug Tips"] },
  { title: "Modules & Packages", topics: ["import basics", "venv", "pip", "Packaging", "__name__", "Third-party"] },
  { title: "OOP in Python", topics: ["Classes", "Attributes & Methods", "Inheritance", "Polymorphism", "Dunder Methods", "dataclasses"] },
  { title: "Iterators & Generators", topics: ["Iterable Protocol", "Iterator", "Generator Functions", "yield", "itertools", "Best Practices"] },
  { title: "Testing", topics: ["pytest basics", "Assertions", "Fixtures", "Parametrize", "Mocks", "Coverage"] },
  { title: "Mini Projects", topics: ["CLI Tool", "Web Request", "Data Task", "File Organizer", "Simple Game", "Refactor"] },
] as const;

const cChapters = [
  { title: "Intro & Setup", topics: ["Toolchain", "Hello C", "Compilation", "Linking", "Comments", "Style Guide"] },
  { title: "Types & Variables", topics: ["ints & floats", "char", "arrays", "const & volatile", "typedef", "sizeof"] },
  { title: "Control Flow", topics: ["if/else", "switch", "loops", "break/continue", "goto?", "ternary"] },
  { title: "Functions", topics: ["declarations", "definitions", "prototypes", "pointers as params", "returning", "variadics"] },
  { title: "Pointers", topics: ["basics", "pointer arithmetic", "arrays & pointers", "void*", "NULL", "const pointers"] },
  { title: "Memory Mgmt", topics: ["stack vs heap", "malloc/free", "calloc/realloc", "leaks", "ownership", "valgrind"] },
  { title: "Structs & Enums", topics: ["struct", "nested", "enum", "bitfields", "typedef combos", "design"] },
  { title: "Files & IO", topics: ["stdio", "fopen/fclose", "fread/fwrite", "fprintf", "buffers", "errors"] },
  { title: "Preprocessor", topics: ["#define", "#include", "macros", "guards", "conditional compile", "tricks"] },
  { title: "Build Systems", topics: ["Makefiles", "Flags", "Debug/Release", "Libraries", "Static vs Shared", "Organization"] },
  { title: "Testing C", topics: ["assert", "unit tests", "mocks", "CI basics", "coverage", "debugging"] },
] as const;

const cppChapters = [
  { title: "C++ Basics", topics: ["setup", "IO", "namespaces", "auto", "range-for", "RAII"] },
  { title: "OOP in C++", topics: ["classes", "constructors", "inheritance", "polymorphism", "virtual", "override"] },
  { title: "Templates", topics: ["function templates", "class templates", "STL traits", "SFINAE", "concepts", "best practices"] },
  { title: "STL Essentials", topics: ["vector", "map", "unordered_map", "string", "algorithm", "iterator"] },
  { title: "Memory & Pointers", topics: ["unique_ptr", "shared_ptr", "weak_ptr", "move", "ref", "lifetime"] },
  { title: "Exceptions", topics: ["throw/catch", "noexcept", "custom", "error codes", "contracts", "guidelines"] },
  { title: "Concurrency", topics: ["threads", "mutex", "future", "async", "atomic", "patterns"] },
  { title: "C++20/23", topics: ["ranges", "coroutines", "modules", "format", "constexpr", "std::expected"] },
  { title: "Build & Tooling", topics: ["CMake", "toolchains", "sanitizers", "profilers", "packaging", "vcpkg"] },
  { title: "Testing", topics: ["gtest", "property tests", "mocks", "fakes", "CI", "coverage"] },
  { title: "Projects", topics: ["CLI", "library", "game", "network", "refactor", "benchmarks"] },
] as const;

const dsaChapters = [
  { title: "Complexity", topics: ["Big-O", "Space", "Amortized", "Recurrence", "Master Theorem", "Trade-offs"] },
  { title: "Arrays & Strings", topics: ["two-pointers", "sliding window", "binary search", "prefix sums", "hashing", "in-place"] },
  { title: "Linked Lists", topics: ["singly", "doubly", "cycle detect", "reverse", "merge", "LRU"] },
  { title: "Stacks & Queues", topics: ["stack ops", "queue ops", "monotonic", "deque", "priority queue", "applications"] },
  { title: "Trees", topics: ["traversals", "BST", "heap", "segment", "fenwick", "tries"] },
  { title: "Graphs", topics: ["BFS/DFS", "shortest path", "MST", "toposort", "components", "flows"] },
  { title: "Recursion & DP", topics: ["memoization", "tabulation", "knapsack", "LCS", "grid", "optimization"] },
  { title: "Greedy", topics: ["intervals", "activity", "huffman", "proof", "pitfalls", "exchange argument"] },
  { title: "Backtracking", topics: ["n-queens", "sudoku", "permutations", "pruning", "state", "bitmask"] },
  { title: "Advanced", topics: ["bit tricks", "randomization", "geometry", "number theory", "mo's", "strings algos"] },
  { title: "Practice Sets", topics: ["easy", "medium", "hard", "company tags", "timed", "mixed"] },
] as const;

const oopChapters = [
  { title: "Principles", topics: ["Abstraction", "Encapsulation", "Inheritance", "Polymorphism", "SOLID", "Composition"] },
  { title: "UML & Modeling", topics: ["class diagrams", "sequence", "state", "activity", "use case", "packages"] },
  { title: "Design Patterns I", topics: ["Singleton", "Factory", "Builder", "Prototype", "Adapter", "Facade"] },
  { title: "Design Patterns II", topics: ["Decorator", "Observer", "Strategy", "Command", "State", "Template"] },
  { title: "Design Patterns III", topics: ["Proxy", "Flyweight", "Composite", "Bridge", "Mediator", "Visitor"] },
  { title: "Refactoring", topics: ["smells", "extract", "inline", "compose methods", "move", "legacy"] },
  { title: "Testing OOP", topics: ["unit", "mocking", "TDD", "testing seams", "interfaces", "fixtures"] },
  { title: "Architecture", topics: ["layers", "ports & adapters", "DDD", "hexagonal", "mvc/mvvm", "modularity"] },
  { title: "Concurrency", topics: ["threads", "locks", "immutability", "actors", "patterns", "pitfalls"] },
  { title: "Case Studies", topics: ["banking", "e-commerce", "game engine", "editor", "cms", "microservices"] },
  { title: "Project", topics: ["requirements", "design", "implementation", "testing", "deployment", "docs"] },
] as const;

const buildSubject = (
  id: string,
  name: string,
  icon: string,
  chapterDefs: ReadonlyArray<{ title: string; topics: ReadonlyArray<string> }>
): Subject => {
  const chapters: Chapter[] = chapterDefs.map((def, idx) =>
    buildChapter(id, idx, `Chapter ${idx + 1}: ${def.title}`, [...def.topics])
  );
  const progress = computeSubjectProgress(chapters);
  return { id, name, icon, progress, chapters };
};

export const subjects: Subject[] = [
  buildSubject("python", "Python", "akar-icons:python-fill", pythonChapters),
  buildSubject("c", "C", "mdi:language-c", cChapters),
  buildSubject("cpp", "C++", "devicon:cplusplus", cppChapters),
  buildSubject("dsa", "DSA", "hugeicons:algorithm", dsaChapters),
  buildSubject("oop", "OOP", "ic:baseline-class", oopChapters),
];
