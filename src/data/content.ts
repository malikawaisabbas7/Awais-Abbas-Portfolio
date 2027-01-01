export interface SkillCategory {
  id: string;
  title: string;
  iconName:
    | "code"
    | "smartphone"
    | "layers"
    | "cpu"
    | "database"
    | "cloud"
    | "box"
    | "wrench";
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  status: string;
  type: "Internship" | "Project-Based Internship" | "Independent";
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
  finalSemesterGpa: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  credentialUrl?: string;
  certificatePdf?: string;
  note?: string;
}

export interface FallbackGithubRepo {
  name: string;
  description: string;
  language: string | null;
  html_url: string;
  updated_at: string;
  topics: string[];
}

export const siteConfig = {
  name: "Awais Abbas",
  designation: "Android Developer | Kotlin | Native Android Development",
  availabilityText:
    "Open to Junior Android Developer Opportunities & Freelance Projects",
  showAvailability: true,
  email: "malikawaisabbas7@gmail.com",
  phone: "+92 325 1296628",
  location: "Rawalpindi, Pakistan",
  githubUrl: "https://github.com/malikawaisabbas7",
  githubUsername: "malikawaisabbas7",
  linkedinUrl: "https://www.linkedin.com/in/awaisabbas7/",
  portfolioUrl: "https://awaisabbas.vercel.app/",
  cvPath: "/resume.pdf",
  cvDownloadName: "Awais_Abbas_Android_Developer_CV.pdf",
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    iconName: "code",
    skills: ["Kotlin", "Java"],
  },
  {
    id: "android-ui",
    title: "Android Development",
    iconName: "smartphone",
    skills: [
      "Android SDK",
      "Jetpack Compose",
      "XML Layouts",
      "Activities",
      "Fragments",
      "RecyclerView",
      "Android Services",
      "Runtime Permissions",
      "View Binding",
      "Material Design 3",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Development",
    iconName: "layers",
    skills: [
      "MVVM",
      "Repository Pattern",
      "Clean Architecture",
      "OOP",
      "Design Patterns",
      "MVC & MVP",
    ],
  },
  {
    id: "storage",
    title: "Database & Backend",
    iconName: "database",
    skills: [
      "Room Database",
      "SQLite",
      "DataStore",
      "Firebase",
      "Firebase Cloud Messaging",
    ],
  },
  {
    id: "networking",
    title: "Networking",
    iconName: "cloud",
    skills: ["Retrofit", "REST APIs", "JSON", "Kotlin Coroutines"],
  },
  {
    id: "di",
    title: "Dependency Injection",
    iconName: "box",
    skills: ["Hilt", "Koin"],
  },
  {
    id: "tools",
    title: "Tools",
    iconName: "wrench",
    skills: ["Android Studio", "Git", "GitHub", "Gradle", "Postman"],
  },
];

export const learningSkills: string[] = [
  "Multi-Module Clean Architecture",
  "Jetpack Macrobenchmark",
  "Android Accessibility",
  "CI/CD & Play Release Management",
];

export const experiences: ExperienceItem[] = [
  {
    id: "mindbyte",
    role: "Android Developer Intern",
    organization: "MindByte Studios · Rawalpindi, Pakistan",
    period: "07 September 2026 – 07 December 2026",
    status: "Previous Internship",
    type: "Internship",
    summary:
      "Worked on Android application development using Kotlin, explored modern Android development practices, and gained practical experience with application architecture, feature implementation, and development workflows.",
    highlights: [
      "Built native Android applications with Kotlin, XML, MVVM, Repository Pattern, and Hilt.",
      "Delivered BLE device discovery, persistent scan history, REST API integration, and background audio playback with notification controls.",
      "Tested applications on physical devices, addressing permission denial, lifecycle changes, and media errors.",
      "Used Git and AI-assisted workflows for implementation, refactoring, code review, and Gradle build verification.",
    ],
    technologies: ["Kotlin", "XML", "MVVM", "Repository Pattern", "Hilt", "BLE", "Media3", "REST APIs", "Git"],
  },
  {
    id: "codealpha",
    role: "Android Development Intern",
    organization: "CodeAlpha",
    period: "July 2026 – August 2026 ",
    status: "Project-Based Internship",
    type: "Project-Based Internship",
    summary:
      "Completed the CodeAlpha Virtual Internship Program in App Development (1st July 2026 – 30th July 2026), delivering native Android applications in Kotlin.",
    highlights: [
      "Built FitTrack Pro (workout, water, and BMI tracker) with Compose, Room, and Firebase Auth/Firestore.",
      "Developed LinguaFlow (language learning app) with lessons, flashcards, quizzes, and progress tracking.",
      "Implemented Flashcard Quiz App (Jetpack Compose) and Random Quote Generator (XML + View Binding).",
    ],
    technologies: ["Kotlin", "Jetpack Compose", "XML", "Room", "Firebase", "Material 3"],
  },
  {
    id: "independent",
    role: "Independent Android Developer",
    organization: "Personal & Portfolio Projects",
    period: "2024 – 2026",
    status: "Ongoing Practice",
    type: "Independent",
    summary:
      "Designed and engineered native Android applications from scratch to deepen expertise across custom Canvas rendering, BLE hardware integration, background media playback, and offline-first storage.",
    highlights: [
      "Built SpinDecisionWheel with Compose Canvas custom orbital wheel rendering, Koin DI, DataStore, and 11 passing instrumentation tests.",
      "Engineered Bluetooth Tracker using Android BLE APIs, Hilt, Room, osmdroid, foreground service scanning, and Google Play Billing.",
      "Developed Local Music Player powered by MediaStore, Media3 ExoPlayer, MediaSessionService, and notification controls.",
      "Created Grocery List & Budget Manager with MVC, MPAndroidChart analytics, and Scoped Storage PDF generation.",
    ],
    technologies: ["Kotlin", "Compose Canvas", "BLE", "Media3", "Hilt", "Koin", "Room"],
  },
];

export const education: EducationItem = {
  degree: "BS Software Engineering",
  institution: "University of Mianwali",
  period: "2022–2026",
  cgpa: "3.11/4.00",
  finalSemesterGpa: "3.92/4.00",
};

export const certifications: CertificationItem[] = [
  {
    title: "AI for App Building",
    issuer: "Google (Coursera)",
    date: "Jul 28, 2026",
    credentialUrl: "https://coursera.org/verify/WZPNZBPH92AR",
    certificatePdf: "/certificates/google-ai-for-app-building.pdf",
  },
  {
    title: "AI Fundamentals",
    issuer: "Google (Coursera)",
    date: "Jul 28, 2026",
    credentialUrl: "https://coursera.org/verify/RG0ZPQBUV235",
    certificatePdf: "/certificates/google-ai-fundamentals.pdf",
  },
  {
    title: "App Development Virtual Internship",
    issuer: "CodeAlpha",
    date: "Jul 31, 2026",
    credentialId: "CA/DF1/174184",
    certificatePdf: "/certificates/codealpha-app-development.pdf",
    note: "Virtual Internship Program (1st July 2026 – 30th July 2026)",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "Jun 06, 2026",
    certificatePdf: "/certificates/cisco-intro-to-cybersecurity.pdf",
  },
];

export const fallbackGithubRepos: FallbackGithubRepo[] = [
  {
    name: "SpinDecisionWheel",
    description:
      "A native Kotlin Android decision wheel built with Jetpack Compose. Create custom wheels, spin random choices, and save reusable decision lists.",
    language: "Kotlin",
    html_url: "https://github.com/malikawaisabbas7/SpinDecisionWheel",
    updated_at: "2026-12-16T10:53:12Z",
    topics: ["kotlin", "jetpack-compose", "mvvm", "material3", "compose-canvas"],
  },
  {
    name: "Bluetooth-Tracker-App",
    description:
      "A native Android Bluetooth LE tracker featuring device discovery, signal strength monitoring, scan history, and location-associated sightings.",
    language: "Kotlin",
    html_url: "https://github.com/malikawaisabbas7/Bluetooth-Tracker-App",
    updated_at: "2026-12-16T10:52:42Z",
    topics: ["kotlin", "bluetooth-low-energy", "hilt", "mvvm", "room-database"],
  },
  {
    name: "Music-Player-App",
    description:
      "A native Kotlin Android music player featuring offline audio discovery, Media3 ExoPlayer, background playback, notification controls, and MVVM architecture.",
    language: "Kotlin",
    html_url: "https://github.com/malikawaisabbas7/Music-Player-App",
    updated_at: "2026-12-16T05:24:20Z",
    topics: ["kotlin", "media3", "mediastore", "mvvm", "xml-layout"],
  },
  {
    name: "GroceryBudgetApp",
    description:
      "A Kotlin Android grocery budget manager featuring monthly budget tracking, grocery expense management, remaining balance monitoring, and PDF reports.",
    language: "Kotlin",
    html_url: "https://github.com/malikawaisabbas7/GroceryBudgetApp",
    updated_at: "2026-12-16T05:43:19Z",
    topics: ["kotlin", "xml-layout", "mpandroidchart", "pdf-export", "sqlite"],
  },
  {
    name: "Internship_Tasks",
    description:
      "A collection of Android development internship tasks covering Kotlin, Android SDK, REST APIs, Firebase, MVVM, MVC, MVP, and software design patterns.",
    language: "Kotlin",
    html_url: "https://github.com/malikawaisabbas7/Internship_Tasks",
    updated_at: "2026-12-16T09:58:00Z",
    topics: ["kotlin", "retrofit", "mvvm", "mvc", "mvp", "firebase"],
  },
  {
    name: "Fitness-Tracker-App",
    description:
      "A Kotlin-based Android fitness tracker built with Jetpack Compose, Material 3, Room, and Firebase. Track workouts, hydration, BMI, and fitness progress.",
    language: "Kotlin",
    html_url: "https://github.com/malikawaisabbas7/Fitness-Tracker-App",
    updated_at: "2026-12-16T08:21:41Z",
    topics: ["kotlin", "jetpack-compose", "room-database", "firebase", "mvvm"],
  },
  {
    name: "Language-Learning-App",
    description:
      "Native Android language-learning app built with Kotlin, Jetpack Compose, MVVM, Room, and Firebase. Features interactive lessons, flashcards, quizzes, and progress tracking.",
    language: "Kotlin",
    html_url: "https://github.com/malikawaisabbas7/Language-Learning-App",
    updated_at: "2026-12-16T08:17:21Z",
    topics: ["kotlin", "jetpack-compose", "firestore", "room-database", "mvvm"],
  },
  {
    name: "Flashcard-Quiz-App",
    description:
      "A native Android flashcard quiz app built with Kotlin and Jetpack Compose, featuring an interactive quiz interface and score tracking.",
    language: "Kotlin",
    html_url: "https://github.com/malikawaisabbas7/Flashcard-Quiz-App",
    updated_at: "2026-12-16T09:38:45Z",
    topics: ["kotlin", "jetpack-compose", "material-design", "quiz-app"],
  },
  {
    name: "Random-Quote-Generator-App",
    description:
      "A native Android app built with Kotlin that displays inspirational quotes with smooth animations, no-repeat selection, and one-tap sharing.",
    language: "Kotlin",
    html_url: "https://github.com/malikawaisabbas7/Random-Quote-Generator-App",
    updated_at: "2026-12-16T07:32:28Z",
    topics: ["kotlin", "xml-layouts", "material-components", "android-animation"],
  },
];
