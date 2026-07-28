export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  gradient: string;
  tech: string[];
  features: string[];
  github: string;
  demo?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "grocery-budget",
    title: "Grocery List & Budget Management App",
    description:
      "A Material Design 3 Android app that helps users plan grocery trips while tracking spending in real time — merging list-making with budget discipline.",
    image: "/projects/grocery.png",
    gradient: "from-primary to-accent",
    tech: ["Kotlin", "Jetpack Compose", "Room Database", "Firebase Auth", "Material 3"],
    features: [
      "Budget Tracking",
      "Expense Management",
      "Reports & Analytics",
      "Room Database",
      "Firebase Authentication",
      "Material Design 3",
    ],
    github: "https://github.com/malikawaisabbas7",
    demo: "#",
    featured: true,
  },
  {
    id: "fitness-tracker",
    title: "Fitness Tracker App",
    description:
      "An activity and workout tracker with rich analytics and an achievement system that keeps users motivated toward their fitness goals.",
    image: "/projects/fitness.png",
    gradient: "from-secondary to-highlight",
    tech: ["Kotlin", "Jetpack Compose", "Room", "MPAndroidChart"],
    features: [
      "Activity Tracking",
      "Workout Analytics",
      "Progress Monitoring",
      "Achievement System",
    ],
    github: "https://github.com/malikawaisabbas7",
    demo: "#",
    featured: true,
  },
  {
    id: "language-learning",
    title: "Language Learning App",
    description:
      "A gamified vocabulary and pronunciation trainer using spaced-repetition flashcards and quizzes to build language fluency.",
    image: "/projects/language.png",
    gradient: "from-accent to-primary",
    tech: ["Kotlin", "Firebase Firestore", "Android SpeechRecognizer"],
    features: [
      "Vocabulary Learning",
      "Flashcards",
      "Pronunciation Practice",
      "Quizzes",
      "Progress Tracking",
    ],
    github: "https://github.com/malikawaisabbas7",
    demo: "#",
    featured: true,
  },
  {
    id: "flashcard-quiz",
    title: "FlashCard Quiz App",
    description:
      "A lightweight, offline-first flashcard quiz app for fast active-recall study sessions.",
    image: "/projects/flashcard.png",
    gradient: "from-highlight to-secondary",
    tech: ["Kotlin", "SQLite", "XML Views"],
    features: ["Custom Decks", "Quiz Mode", "Local Persistence"],
    github: "https://github.com/malikawaisabbas7",
    demo: "#",
    featured: false,
  },
  {
    id: "quote-generator",
    title: "Random Quote Generator",
    description:
      "A minimalist app that surfaces a fresh dose of inspiration on every launch, with sharing built in.",
    image: "/projects/quote.png",
    gradient: "from-primary to-secondary",
    tech: ["Kotlin", "REST API", "Retrofit"],
    features: ["REST API Integration", "Share to Social", "Favorites"],
    github: "https://github.com/malikawaisabbas7",
    demo: "#",
    featured: false,
  },
];
