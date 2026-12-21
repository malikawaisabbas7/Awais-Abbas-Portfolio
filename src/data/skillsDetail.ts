export interface SkillDetail {
  slug: string;
  name: string;
  category:
    | "Language"
    | "UI Building"
    | "Designing"
    | "Architecture"
    | "Dependency Injection"
    | "Persistence"
    | "Async State"
    | "Hardware & Media"
    | "Networking & Cloud"
    | "Testing"
    | "Deploying";
  row: 1 | 2 | 3;
  iconKey:
    | "kotlin"
    | "compose"
    | "xml"
    | "material"
    | "canvas"
    | "viewbinding"
    | "list"
    | "figma"
    | "layers"
    | "hilt"
    | "koin"
    | "database"
    | "datastore"
    | "flow"
    | "coroutines"
    | "repo"
    | "bluetooth"
    | "music"
    | "api"
    | "firebase"
    | "test"
    | "ui-test"
    | "gradle"
    | "git";
  summary: string;
  howIUseIt: string;
  projectIds: string[];
}

export const skillsCatalog: SkillDetail[] = [
  // Row 1: Left -> Right (Languages, UI & Designing)
  {
    slug: "kotlin",
    name: "Kotlin",
    category: "Language",
    row: 1,
    iconKey: "kotlin",
    summary:
      "Primary language for all my native Android applications, leveraging null safety, data classes, sealed UI states, and coroutines.",
    howIUseIt:
      "Used across every featured and internship Android app for clean ViewModels, domain models, and Compose/XML UI logic.",
    projectIds: [
      "spin-decision-wheel",
      "bluetooth-tracker",
      "local-music-player",
      "grocery-budget-manager",
      "fittrack-pro",
      "linguaflow",
    ],
  },
  {
    slug: "jetpack-compose",
    name: "Jetpack Compose",
    category: "UI Building",
    row: 1,
    iconKey: "compose",
    summary:
      "Declarative Android UI toolkit for building reactive screens, custom animations, and reusable Material 3 components.",
    howIUseIt:
      "Built SpinDecisionWheel, FitTrack Pro, LinguaFlow, and Flashcard Quiz App using Compose state hoisting and Navigation Compose.",
    projectIds: [
      "spin-decision-wheel",
      "fittrack-pro",
      "linguaflow",
      "flashcard-quiz",
    ],
  },
  {
    slug: "xml-views",
    name: "XML Layouts",
    category: "UI Building",
    row: 1,
    iconKey: "xml",
    summary:
      "Traditional Android View system with ConstraintLayout, Fragments, RecyclerView, and Material Components.",
    howIUseIt:
      "Used in Bluetooth Tracker, Local Music Player, Grocery List & Budget Manager, and Internship_Tasks modules.",
    projectIds: [
      "bluetooth-tracker",
      "local-music-player",
      "grocery-budget-manager",
      "random-quote-generator",
      "weather-news-app",
      "contacts-call-log",
    ],
  },
  {
    slug: "material-design-3",
    name: "Material Design 3",
    category: "Designing",
    row: 1,
    iconKey: "material",
    summary:
      "Google's modern Android design system for adaptive typography, color tokens, elevation, sheets, and accessible touch targets.",
    howIUseIt:
      "Applied Material 3 themes, bottom sheets, chips, and progress indicators across Compose and XML apps.",
    projectIds: [
      "spin-decision-wheel",
      "grocery-budget-manager",
      "fittrack-pro",
      "linguaflow",
    ],
  },
  {
    slug: "compose-canvas",
    name: "Compose Canvas",
    category: "Designing",
    row: 1,
    iconKey: "canvas",
    summary:
      "Custom 2D vector drawing and orbital geometry in Jetpack Compose for bespoke interactive graphics.",
    howIUseIt:
      "Engineered the custom spinning orbital wheel, dynamic segment angles, and pointer alignment in SpinDecisionWheel.",
    projectIds: ["spin-decision-wheel"],
  },
  {
    slug: "view-binding",
    name: "View Binding",
    category: "UI Building",
    row: 1,
    iconKey: "viewbinding",
    summary:
      "Compile-time null-safe XML view references replacing error-prone findViewById calls.",
    howIUseIt:
      "Used in Bluetooth Tracker, Random Quote Generator, and Weather & News App for clean Activity/Fragment binding.",
    projectIds: [
      "bluetooth-tracker",
      "random-quote-generator",
      "weather-news-app",
    ],
  },
  {
    slug: "recyclerview",
    name: "RecyclerView & DiffUtil",
    category: "UI Building",
    row: 1,
    iconKey: "list",
    summary:
      "Efficient scrollable lists using ViewHolders, ListAdapter, and DiffUtil item diffing.",
    howIUseIt:
      "Used for device discovery feeds, local audio tracks, grocery items, contacts/call logs, and news feeds.",
    projectIds: [
      "bluetooth-tracker",
      "local-music-player",
      "grocery-budget-manager",
      "contacts-call-log",
      "weather-news-app",
    ],
  },
  {
    slug: "figma",
    name: "Figma UI Design",
    category: "Designing",
    row: 1,
    iconKey: "figma",
    summary:
      "UI wireframing and screen prototyping prior to implementing Android XML or Compose layouts.",
    howIUseIt:
      "Used for planning mobile screen flows, spacing hierarchy, and dark-theme palettes before coding.",
    projectIds: ["spin-decision-wheel", "grocery-budget-manager"],
  },

  // Row 2: Right -> Left (Architecture, DI, Persistence & State)
  {
    slug: "mvvm",
    name: "MVVM Architecture",
    category: "Architecture",
    row: 2,
    iconKey: "layers",
    summary:
      "Model-View-ViewModel pattern separating UI rendering from observable state and business logic.",
    howIUseIt:
      "Core architecture in SpinDecisionWheel, Bluetooth Tracker, Local Music Player, FitTrack Pro, LinguaFlow, and Weather & News.",
    projectIds: [
      "spin-decision-wheel",
      "bluetooth-tracker",
      "local-music-player",
      "fittrack-pro",
      "linguaflow",
      "weather-news-app",
    ],
  },
  {
    slug: "hilt",
    name: "Dagger Hilt",
    category: "Dependency Injection",
    row: 2,
    iconKey: "hilt",
    summary:
      "Standard Android compile-time dependency injection framework built on Dagger.",
    howIUseIt:
      "Provisions BLE scanners, Room DAOs, repositories, and services cleanly in Bluetooth Tracker.",
    projectIds: ["bluetooth-tracker"],
  },
  {
    slug: "koin",
    name: "Koin DI",
    category: "Dependency Injection",
    row: 2,
    iconKey: "koin",
    summary:
      "Lightweight Kotlin-first dependency injection framework with clean Compose and ViewModel DSL.",
    howIUseIt:
      "Used in SpinDecisionWheel to inject ViewModels and DataStore persistence modules.",
    projectIds: ["spin-decision-wheel"],
  },
  {
    slug: "room-database",
    name: "Room Database",
    category: "Persistence",
    row: 2,
    iconKey: "database",
    summary:
      "Jetpack SQLite ORM providing compile-time verified queries, entities, DAOs, and reactive Flow streams.",
    howIUseIt:
      "Stores BLE sighting history with migrations in Bluetooth Tracker, plus offline records in FitTrack Pro and LinguaFlow.",
    projectIds: ["bluetooth-tracker", "fittrack-pro", "linguaflow"],
  },
  {
    slug: "datastore",
    name: "Preferences DataStore",
    category: "Persistence",
    row: 2,
    iconKey: "datastore",
    summary:
      "Asynchronous, coroutine-backed key-value storage replacing legacy SharedPreferences.",
    howIUseIt:
      "Persists custom saved wheels in SpinDecisionWheel and user preferences/settings in Bluetooth Tracker, FitTrack Pro, and LinguaFlow.",
    projectIds: [
      "spin-decision-wheel",
      "bluetooth-tracker",
      "fittrack-pro",
      "linguaflow",
    ],
  },
  {
    slug: "stateflow",
    name: "StateFlow & Flow",
    category: "Async State",
    row: 2,
    iconKey: "flow",
    summary:
      "Reactive Kotlin streams for lifecycle-aware unidirectional UI state management.",
    howIUseIt:
      "Drives reactive Compose and View screens cleanly across SpinDecisionWheel, Bluetooth Tracker, FitTrack Pro, and LinguaFlow.",
    projectIds: [
      "spin-decision-wheel",
      "bluetooth-tracker",
      "fittrack-pro",
      "linguaflow",
    ],
  },
  {
    slug: "kotlin-coroutines",
    name: "Kotlin Coroutines",
    category: "Async State",
    row: 2,
    iconKey: "coroutines",
    summary:
      "Structured concurrency for non-blocking database queries, network calls, and background tasks.",
    howIUseIt:
      "Handles MediaStore scanning, Room operations, BLE flows, and API requests off the main thread.",
    projectIds: [
      "spin-decision-wheel",
      "bluetooth-tracker",
      "local-music-player",
      "fittrack-pro",
      "linguaflow",
    ],
  },
  {
    slug: "repository-pattern",
    name: "Repository Pattern",
    category: "Architecture",
    row: 2,
    iconKey: "repo",
    summary:
      "Abstraction layer mediating between local databases, platform APIs, and remote REST services.",
    howIUseIt:
      "Separates data sources from ViewModels in Local Music Player, Bluetooth Tracker, FitTrack Pro, and Internship_Tasks.",
    projectIds: [
      "local-music-player",
      "bluetooth-tracker",
      "fittrack-pro",
      "weather-news-app",
    ],
  },

  // Row 3: Left -> Right (Platform APIs, Networking, Testing & Deploying)
  {
    slug: "bluetooth-le",
    name: "Bluetooth Low Energy",
    category: "Hardware & Media",
    row: 3,
    iconKey: "bluetooth",
    summary:
      "Android BLE scanning APIs, RSSI signal monitoring, device deduplication, and version-aware Bluetooth permissions.",
    howIUseIt:
      "Powers real-time nearby BLE discovery, proximity estimation, and foreground-service scanning in Bluetooth Tracker.",
    projectIds: ["bluetooth-tracker"],
  },
  {
    slug: "media3-exoplayer",
    name: "Media3 ExoPlayer",
    category: "Hardware & Media",
    row: 3,
    iconKey: "music",
    summary:
      "AndroidX Media3 playback engine with MediaSessionService and MediaController for background audio and system notifications.",
    howIUseIt:
      "Drives offline music playback, seeking, and lock-screen/notification controls in Local Music Player.",
    projectIds: ["local-music-player"],
  },
  {
    slug: "retrofit-rest",
    name: "Retrofit & REST APIs",
    category: "Networking & Cloud",
    row: 3,
    iconKey: "api",
    summary:
      "Type-safe HTTP client with Gson serialization for consuming JSON REST APIs on Android.",
    howIUseIt:
      "Integrates Open-Meteo weather forecasts and GNews headlines across MVVM, MVC, MVP, and MVI exercises.",
    projectIds: ["weather-news-app"],
  },
  {
    slug: "firebase",
    name: "Firebase Suite",
    category: "Networking & Cloud",
    row: 3,
    iconKey: "firebase",
    summary:
      "Firebase Authentication, Cloud Firestore, and Firebase Cloud Messaging (FCM) for auth, cloud sync, and push notifications.",
    howIUseIt:
      "Used in FitTrack Pro, LinguaFlow, and the Firebase Push Notification module (NotificationChannels + MyFirebaseMessagingService).",
    projectIds: [
      "fittrack-pro",
      "linguaflow",
      "firebase-push-notifications",
    ],
  },
  {
    slug: "junit-testing",
    name: "JUnit Unit Testing",
    category: "Testing",
    row: 3,
    iconKey: "test",
    summary:
      "JVM unit testing for business rules, selection logic, and repository behavior.",
    howIUseIt:
      "Included in SpinDecisionWheel, Bluetooth Tracker, and Local Music Player Gradle test suites.",
    projectIds: [
      "spin-decision-wheel",
      "bluetooth-tracker",
      "local-music-player",
    ],
  },
  {
    slug: "compose-ui-testing",
    name: "Instrumentation & UI Test",
    category: "Testing",
    row: 3,
    iconKey: "ui-test",
    summary:
      "Android instrumentation tests, Compose UI tests, and Room database tests verified on physical devices.",
    howIUseIt:
      "Verified 11 passing Compose UI instrumentation tests on a physical TECNO LD7 device in SpinDecisionWheel, plus Room tests in Bluetooth Tracker.",
    projectIds: ["spin-decision-wheel", "bluetooth-tracker"],
  },
  {
    slug: "gradle-build",
    name: "Gradle & Play Billing",
    category: "Deploying",
    row: 3,
    iconKey: "gradle",
    summary:
      "Android Gradle Plugin (Kotlin DSL), R8/ProGuard optimization, release build types, and Google Play Billing integration.",
    howIUseIt:
      "Configured releaseOptimized/benchmark build variants, KSP processors, and Play Billing verification in Bluetooth Tracker.",
    projectIds: ["bluetooth-tracker", "spin-decision-wheel"],
  },
  {
    slug: "git-github",
    name: "Git & GitHub",
    category: "Deploying",
    row: 3,
    iconKey: "git",
    summary:
      "Version control workflows, feature branching, clean commit history, and open-source project documentation.",
    howIUseIt:
      "Used across all 13 public repositories and MindByte Studios / CodeAlpha internship workflows.",
    projectIds: [
      "spin-decision-wheel",
      "bluetooth-tracker",
      "local-music-player",
      "grocery-budget-manager",
    ],
  },
];

export function getSkillBySlug(slug: string): SkillDetail | undefined {
  return skillsCatalog.find((s) => s.slug === slug);
}
