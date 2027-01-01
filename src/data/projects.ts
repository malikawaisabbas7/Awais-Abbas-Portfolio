export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "featured" | "additional";
  badge: string;
  description: string;
  overview: string;
  problemStatement: string;
  solution: string;
  uiToolkit: string;
  architecture: string;
  sdkRange: string;
  image?: string;
  screenshots: ProjectScreenshot[];
  demoGif?: string;
  moduleSummary?: {
    packagePath: string;
    components: string[];
  };
  tech: string[];
  features: string[];
  implementationHighlights: string[];
  github: string;
  repoLabel: string;
  scopeNote?: string;
}

export const projects: Project[] = [
  {
    id: "meeting-alert",
    title: "Meeting Alert",
    subtitle: "Context-aware meeting notifications · Android application",
    category: "featured",
    badge: "Flagship · In Development",
    description:
      "A native Android application designed to help users notice important meeting moments through configurable profiles, keyword rules, and notification workflows.",
    overview:
      "Meeting Alert is being engineered as a Kotlin and Jetpack Compose Android application with layered architecture. Its current foundation includes profile and keyword management, local history, a caption-event simulator for development, and notification workflows.",
    problemStatement:
      "Important names, action items, and direct requests can be easy to miss during busy online meetings, especially when people need configurable rules for what deserves attention.",
    solution:
      "The application provides configurable meeting profiles and keyword rules, then evaluates supplied caption text through a local detection engine to classify matches and create alert events.",
    uiToolkit: "Jetpack Compose · Material 3",
    architecture: "Clean Architecture · MVVM · Hilt · Room · DataStore",
    sdkRange: "Native Android (Kotlin)",
    screenshots: [
      {
        src: "https://raw.githubusercontent.com/malikawaisabbas7/MeetingAlertApp/main/docs/ui-ux/audit_screenshots/g_reg_home.png",
        alt: "Meeting Alert Android dashboard showing profile status, alert summary, and app navigation",
        caption: "Dashboard · Current development build",
      },
      {
        src: "https://raw.githubusercontent.com/malikawaisabbas7/MeetingAlertApp/main/docs/ui-ux/audit_screenshots/d3_alerts_active.png",
        alt: "Meeting Alert alert center showing active meeting mention alerts",
        caption: "Alert Center · Active alert workflow",
      },
      {
        src: "https://raw.githubusercontent.com/malikawaisabbas7/MeetingAlertApp/main/docs/ui-ux/audit_screenshots/e_notification_settings.png",
        alt: "Meeting Alert notification settings for sound, vibration, escalation, and quiet hours",
        caption: "Notification Settings · User-configurable alert behavior",
      },
      {
        src: "https://raw.githubusercontent.com/malikawaisabbas7/MeetingAlertApp/main/docs/ui-ux/audit_screenshots/f_simulator_scenarios_fixed.png",
        alt: "Meeting Alert debug event simulator showing sample caption scenarios and priority levels",
        caption: "Event Simulator · Debug-only development tool",
      },
    ],
    moduleSummary: {
      packagePath: "com.meetingalert.app",
      components: [
        "Dashboard, Profiles, Keywords, Alerts, History, Settings, and development Simulator",
        "Caption-text normalization, exact/fuzzy keyword matching, mention classification, confidence scoring, and duplicate-event prevention",
        "Room, DataStore, Firebase integration source, and background workers",
      ],
    },
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "MVVM",
      "Clean Architecture",
      "Hilt",
      "Room",
      "DataStore",
      "Firebase",
      "WorkManager",
    ],
    features: [
      "Configurable meeting profiles and keyword rules",
      "Caption-text matching with exact and fuzzy matching paths",
      "Mention/direct-request classification and confidence-based prioritization",
      "Alert history with acknowledge, snooze, and dismiss workflows",
      "Development-only simulator for supplying sample caption events",
    ],
    implementationHighlights: [
      "Separates presentation, domain, and data responsibilities to keep detection logic testable.",
      "Normalizes caption text and evaluates keyword matches with classification, confidence, and duplicate-event safeguards.",
      "Uses Room for local persistence and DataStore for preferences, with Firebase integration source present in the repository.",
    ],
    github: "https://github.com/malikawaisabbas7/MeetingAlertApp",
    repoLabel: "MeetingAlertApp",
    scopeNote:
      "Important development status: live Google Meet caption capture is not implemented. The caption simulator is a debug-only development tool, not a live meeting integration. Firebase source code in the repository does not mean cloud services are deployed or production-verified. The application remains in development and is not presented as a released product.",
  },
  {
    id: "spin-decision-wheel",
    title: "SpinDecisionWheel",
    subtitle: "Interactive Decision Maker with Custom Compose Canvas Wheel",
    category: "featured",
    badge: "Featured · Compose & Canvas",
    description:
      "An interactive decision-making Android application that helps users make everyday choices using customizable spinning wheels, ready-made presets, and locally saved wheels.",
    overview:
      "SpinDecisionWheel removes everyday decision fatigue with an animated orbital spinning wheel rendered via Jetpack Compose Canvas. Users can pick from 6 predefined decision categories or create, edit, preview, and persist custom wheels with 2–12 options.",
    problemStatement:
      "People spend unnecessary time choosing between routine options (meals, movies, group activities) and generic randomizers rarely let users save and reuse personalized choice lists cleanly.",
    solution:
      "Built a native Kotlin and Jetpack Compose application with an animated Canvas orbital wheel, preset categories, a custom wheel editor with live preview, and local DataStore persistence.",
    uiToolkit: "Jetpack Compose · Material 3 · Compose Canvas",
    architecture: "MVVM · StateFlow · SavedStateHandle · Koin · Navigation Compose",
    sdkRange: "API 24+ (Target SDK 37)",
    image: "/projects/spin-wheel/wheel-v2.png",
    demoGif: "/projects/spin-wheel/demo.gif",
    screenshots: [
      {
        src: "/projects/spin-wheel/wheel-v2.png",
        alt: "SpinDecisionWheel interactive orbital spinner screen",
        caption: "Interactive orbital spinner with dark purple and cyan theme",
      },
      {
        src: "/projects/spin-wheel/home.png",
        alt: "SpinDecisionWheel home screen with quick picks",
        caption: "Home screen and predefined quick-pick decision categories",
      },
      {
        src: "/projects/spin-wheel/my-wheels.png",
        alt: "SpinDecisionWheel saved custom wheels list",
        caption: "My Wheels screen for managing saved custom wheels",
      },
      {
        src: "/projects/spin-wheel/editor-v2.png",
        alt: "SpinDecisionWheel custom wheel editor",
        caption: "Create custom wheels with 2–12 choices and live preview",
      },
      {
        src: "/projects/spin-wheel/edit-v2.png",
        alt: "SpinDecisionWheel edit saved wheel screen",
        caption: "Edit existing custom wheel names and options",
      },
      {
        src: "/projects/spin-wheel/result-v2.png",
        alt: "SpinDecisionWheel winning choice result sheet",
        caption: "Dedicated result sheet showing the winning choice",
      },
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Compose Canvas",
      "MVVM",
      "StateFlow",
      "Koin",
      "Navigation Compose",
      "Preferences DataStore",
      "SavedStateHandle",
      "JUnit & Compose UI Test",
    ],
    features: [
      "6 predefined decision presets (What should we eat?, Movie night, Date night, Weekend plan, Friends challenge, Who does it?)",
      "Custom wheel builder supporting 2–12 choices with custom wheel names",
      "My Wheels local management: reopen, edit, and delete saved wheels",
      "Custom orbital wheel rendered via Jetpack Compose Canvas with smooth spin animation",
      "Numbered segments with choice key fallback when labels are long",
      "Dedicated result sheet and Last Pick memory",
    ],
    implementationHighlights: [
      "Pre-selects the winning entry index before animation and computes the exact final rotation angle so visual pointer alignment matches the selected outcome.",
      "Uses stable entry IDs so duplicate choice labels remain distinguishable during editing and selection.",
      "Persists editor drafts with SavedStateHandle and stores saved custom wheels locally via Preferences DataStore.",
      "Includes JVM unit tests and 11 Compose UI instrumentation tests verified on a physical Android device.",
    ],
    github: "https://github.com/malikawaisabbas7/SpinDecisionWheel",
    repoLabel: "SpinDecisionWheel",
  },
  {
    id: "bluetooth-tracker",
    title: "Bluetooth Tracker",
    subtitle: "BLE Device Discovery, RSSI Proximity & Location History",
    category: "featured",
    badge: "In Progress · Release QA",
    description:
      "A native Android application focused on discovering nearby Bluetooth Low Energy devices, estimating proximity from RSSI signal strength, and logging local scan history.",
    overview:
      "Bluetooth Tracker discovers nearby BLE peripherals and supported tracking tags using Android Bluetooth Low Energy APIs, logs sightings locally in Room with optional phone location coordinates, and renders historical sightings on an OpenStreetMap view.",
    problemStatement:
      "Locating nearby Bluetooth Low Energy devices or checking where a phone last observed a supported tag is difficult without real-time signal feedback and a local sighting history.",
    solution:
      "Engineered an MVVM Android application using Hilt, Room, Preferences DataStore, Android BLE scanning with version-aware runtime permissions, Fused Location Provider, and osmdroid map visualization.",
    uiToolkit: "XML Views · Fragments · View Binding · Material Components",
    architecture: "MVVM · Hilt · Room · Kotlin Coroutines & Flow · Jetpack Navigation",
    sdkRange: "API 26+ (Target SDK 36)",
    image: "/projects/bluetooth-tracker/home.png",
    demoGif: "/projects/bluetooth-tracker/demo.gif",
    screenshots: [
      {
        src: "/projects/bluetooth-tracker/home.png",
        alt: "Bluetooth Tracker home scanning screen",
        caption: "Nearby BLE scan overview and device counts",
      },
      {
        src: "/projects/bluetooth-tracker/devices.png",
        alt: "Bluetooth Tracker discovered devices list",
        caption: "Discovered BLE devices and supported tags",
      },
      {
        src: "/projects/bluetooth-tracker/detail.png",
        alt: "Bluetooth Tracker device detail and RSSI signal view",
        caption: "Device details with RSSI signal strength proximity indicator",
      },
      {
        src: "/projects/bluetooth-tracker/history.png",
        alt: "Bluetooth Tracker scan history and OpenStreetMap view",
        caption: "Local detection history and map sighting visualization",
      },
      {
        src: "/projects/bluetooth-tracker/settings.png",
        alt: "Bluetooth Tracker settings screen",
        caption: "Scan duration, units, themes, and ignored device settings",
      },
    ],
    tech: [
      "Kotlin",
      "XML Views",
      "View Binding",
      "MVVM",
      "Hilt",
      "Room Database",
      "Preferences DataStore",
      "Bluetooth LE APIs",
      "Coroutines & Flow",
      "Fused Location Provider",
      "osmdroid",
      "Foreground Service",
      "Google Play Billing",
    ],
    features: [
      "Real-time Bluetooth Low Energy scanning with Android runtime permission handling",
      "RSSI-based signal strength and approximate proximity indicators",
      "Local Room database history of detected devices and timestamps",
      "Optional phone location association rendered on OpenStreetMap via osmdroid",
      "Optional foreground service for periodic scanning with notification cooldowns",
      "Google Play Billing subscription integration paired with a Node.js verification server",
    ],
    implementationHighlights: [
      "Implements Android-version-aware Bluetooth and location runtime permission flows for modern Android releases.",
      "Keeps BLE sightings and location observations on-device inside Room rather than transmitting user tracking data to external servers.",
      "Provisions dependencies cleanly with Hilt and uses Jetpack Macrobenchmark, JUnit, and Room instrumentation tests.",
    ],
    github: "https://github.com/malikawaisabbas7/Bluetooth-Tracker-App",
    repoLabel: "Bluetooth-Tracker-App",
    scopeNote:
      "RSSI proximity values are environmental estimates. Location sightings are recorded locally on-device when location permission is granted; there is no server-side location tracking.",
  },
  {
    id: "local-music-player",
    title: "Local Music Player",
    subtitle: "Offline Audio Player with Media3 ExoPlayer & MediaSessionService",
    category: "featured",
    badge: "Featured · Media3 & Services",
    description:
      "A native Android music player that discovers audio files stored locally via MediaStore and delivers background playback with Media3 ExoPlayer and system notification controls.",
    overview:
      "Local Music Player indexes audio files stored on the user's device through Android MediaStore and separates audio playback from the UI lifecycle by hosting ExoPlayer inside a MediaSessionService.",
    problemStatement:
      "Playing local audio files cleanly requires handling version-specific storage permissions and keeping playback active with system notification controls after leaving the activity.",
    solution:
      "Built an MVVM + Repository + Use Case architecture where MediaStore queries local audio and metadata while MediaSessionService hosts ExoPlayer and exposes playback state to the activity via MediaController.",
    uiToolkit: "XML Views · RecyclerView · Material Components",
    architecture: "MVVM · Repository Pattern · Use Case · Coroutines",
    sdkRange: "API 24+ (Target SDK 37)",
    image: "/projects/music-player/music-playing.jpeg",
    demoGif: "/projects/music-player/demo.gif",
    screenshots: [
      {
        src: "/projects/music-player/music-playing.jpeg",
        alt: "Local Music Player now playing controls and library",
        caption: "Active track playback with seek bar and transport controls",
      },
      {
        src: "/projects/music-player/library.jpeg",
        alt: "Local Music Player audio library list",
        caption: "Indexed local music library queried from MediaStore",
      },
      {
        src: "/projects/music-player/notification.jpeg",
        alt: "Local Music Player system notification media controls",
        caption: "Android media notification controls during background playback",
      },
      {
        src: "/projects/music-player/permission.jpeg",
        alt: "Local Music Player audio permission screen",
        caption: "Runtime audio access screen (READ_MEDIA_AUDIO / READ_EXTERNAL_STORAGE)",
      },
    ],
    tech: [
      "Kotlin",
      "XML Views",
      "RecyclerView",
      "Media3 ExoPlayer",
      "MediaSessionService",
      "MediaController",
      "Android MediaStore",
      "MVVM",
      "Repository Pattern",
      "Kotlin Coroutines",
    ],
    features: [
      "Offline audio discovery and track metadata parsing via Android MediaStore",
      "Play, pause, previous, next, SeekBar scrubbing, and ±10s seeking",
      "Background audio playback hosted in MediaSessionService",
      "Android system media notification controls with embedded artwork fallback",
      "Version-aware runtime audio permissions (READ_MEDIA_AUDIO on Android 13+, READ_EXTERNAL_STORAGE on older APIs)",
    ],
    implementationHighlights: [
      "Decouples playback lifecycle from UI Activities using MediaSessionService and MediaController.",
      "Separates MediaStore querying (Data), library retrieval (Use Case), and player state updates (ViewModel + Coroutines).",
      "Handles audio interruptions and media errors cleanly; passed 19 manual functional QA scenarios.",
    ],
    github: "https://github.com/malikawaisabbas7/Music-Player-App",
    repoLabel: "Music-Player-App",
  },
  {
    id: "grocery-budget-manager",
    title: "Grocery List & Budget Manager",
    subtitle: "BS Software Engineering FYP · Expense Tracking & PDF Exporter",
    category: "featured",
    badge: "Featured · Offline Utility",
    description:
      "An offline-first native Kotlin Android application using XML Views and Material Design 3 to manage grocery lists, track monthly budgets, visualize spending charts, and export PDF reports.",
    overview:
      "Grocery List & Budget Manager helps shoppers stay within monthly grocery limits with real-time unit pricing, automatic over-budget item highlighting, interactive MPAndroidChart analytics, and Scoped Storage PDF report exports.",
    problemStatement:
      "Shoppers frequently exceed monthly grocery limits because basic note apps lack real-time remaining balance tracking, unit-price calculations, and printable expense summaries.",
    solution:
      "Implemented an offline-first MVC Kotlin Android app with per-user SharedPreferences + Gson isolation, MPAndroidChart weekly/monthly graphs, and Android PdfDocument + WebView PDF export saved via MediaStore.",
    uiToolkit: "XML Views · Material Design 3 · ConstraintLayout · RecyclerView",
    architecture: "Android MVC · StorageService · AuthManager · DiffUtil ListAdapter",
    sdkRange: "API 24+ (Target SDK 36)",
    image: "/projects/grocery-budget/dashboard.png",
    screenshots: [
      {
        src: "/projects/grocery-budget/dashboard.png",
        alt: "Grocery List and Budget Manager main dashboard",
        caption: "Monthly budget progress, remaining balance, and grocery items",
      },
      {
        src: "/projects/grocery-budget/add-item.png",
        alt: "Grocery List add item form with unit price calculation",
        caption: "Add/Edit item form with dynamic unit price and payment mode",
      },
      {
        src: "/projects/grocery-budget/reports.png",
        alt: "Grocery spending analytics with MPAndroidChart",
        caption: "Category and payment-mode analytics powered by MPAndroidChart",
      },
      {
        src: "/projects/grocery-budget/pdf-preview.png",
        alt: "Grocery budget HTML and PDF report preview",
        caption: "Itemized HTML summary exported to PDF via MediaStore",
      },
    ],
    tech: [
      "Kotlin",
      "XML Views",
      "Material Design 3",
      "ConstraintLayout",
      "RecyclerView",
      "MVC",
      "SharedPreferences",
      "Gson",
      "MPAndroidChart",
      "PdfDocument & WebView",
      "Scoped Storage (MediaStore)",
    ],
    features: [
      "Monthly budget setup with real-time LinearProgressIndicator and low-budget warnings",
      "Dynamic unit price calculation (total price / quantity) while typing",
      "Cumulative over-budget threshold detection that highlights exceeding items in red",
      "Search, multi-criteria sorting, category chips, and swipe-to-delete with Undo",
      "MPAndroidChart weekly and 6-month trend charts by category and payment method",
      "HTML-to-PDF summary export saved to Documents/GroceryApp via MediaStore",
    ],
    implementationHighlights: [
      "Isolates multi-user local data using per-account SharedPreferences keys (GroceryPrefs_<email>) with Gson serialization.",
      "Uses Android Scoped Storage (ContentResolver + MediaStore.Files) to save PDF reports on Android 10+ without legacy storage permissions.",
    ],
    github: "https://github.com/malikawaisabbas7/GroceryBudgetApp",
    repoLabel: "GroceryBudgetApp",
  },
  {
    id: "fittrack-pro",
    title: "FitTrack Pro — Fitness Tracker",
    subtitle: "Workout, Hydration & BMI Tracker (CodeAlpha)",
    category: "additional",
    badge: "CodeAlpha · Compose + Room + Firebase",
    description:
      "A Kotlin and Jetpack Compose fitness application for logging workouts, monitoring daily water intake, calculating BMI, and viewing weekly progress analytics.",
    overview:
      "Developed during the CodeAlpha Android Development internship, FitTrack Pro combines local Room persistence with Firebase Authentication and Firestore for workout, hydration, and BMI tracking.",
    problemStatement:
      "Fitness beginners often juggle separate apps for workout logs, hydration tracking, and BMI checks.",
    solution:
      "Created a unified Material 3 Compose dashboard with Room local storage, DataStore preferences, and Firebase Auth/Firestore integration.",
    uiToolkit: "Jetpack Compose · Material Design 3",
    architecture: "MVVM · Repository Pattern · StateFlow · Navigation Compose",
    sdkRange: "API 26+ (Target SDK 35)",
    image: "/projects/fitness-tracker/dashboard.png",
    screenshots: [
      {
        src: "/projects/fitness-tracker/dashboard.png",
        alt: "FitTrack Pro dashboard screen",
        caption: "Dashboard with step progress, calories, and daily metrics",
      },
      {
        src: "/projects/fitness-tracker/progress.png",
        alt: "FitTrack Pro progress analytics screen",
        caption: "Weekly workout statistics and progress view",
      },
      {
        src: "/projects/fitness-tracker/water-tracker.png",
        alt: "FitTrack Pro daily water tracker screen",
        caption: "Daily hydration glass-by-glass tracker",
      },
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "MVVM",
      "Room Database",
      "Firebase Auth",
      "Cloud Firestore",
      "DataStore",
      "Coil",
    ],
    features: [
      "Workout logging across 8 exercise categories with search and swipe-to-delete",
      "Interactive glass-by-glass daily water intake tracker",
      "Instant BMI calculator with color-coded screening scale",
      "Achievement badges and weekly progress summaries",
    ],
    implementationHighlights: [
      "Coordinates local Room entities/DAOs and Firebase services behind a repository layer.",
      "Drives Compose screens declaratively with ViewModel StateFlow.",
    ],
    github: "https://github.com/malikawaisabbas7/Fitness-Tracker-App",
    repoLabel: "Fitness-Tracker-App",
  },
  {
    id: "linguaflow",
    title: "LinguaFlow — Language Learning App",
    subtitle: "Lessons, Flashcards, Quizzes & Progress Tracking (CodeAlpha)",
    category: "additional",
    badge: "CodeAlpha · Compose + Room + Firebase",
    description:
      "An interactive Android language-learning application featuring structured lessons, 3D flip flashcards, multiple-choice quizzes, and streak/XP tracking.",
    overview:
      "Built during the CodeAlpha internship, LinguaFlow guides learners through target language onboarding, daily goal setup, categorized lessons, vocabulary practice, and spaced-repetition flashcards.",
    problemStatement:
      "Self-learners benefit from combining structured vocabulary lessons, active-recall flashcards, and daily goal tracking in one lightweight mobile flow.",
    solution:
      "Built an offline-first Jetpack Compose app backed by Room Database, DataStore Preferences, MPAndroidChart progress visualization, and Firebase Auth/Firestore.",
    uiToolkit: "Jetpack Compose · Material Design 3",
    architecture: "MVVM · Repository Pattern · StateFlow · Navigation Compose",
    sdkRange: "API 24+ (Target SDK 34)",
    image: "/projects/language-learning/home.png",
    screenshots: [
      {
        src: "/projects/language-learning/home.png",
        alt: "LinguaFlow learning dashboard screen",
        caption: "Learning dashboard with daily goal progress ring and lesson path",
      },
      {
        src: "/projects/language-learning/lessons.png",
        alt: "LinguaFlow categorized lessons screen",
        caption: "Categorized vocabulary, grammar, and phrase lessons",
      },
      {
        src: "/projects/language-learning/quiz.png",
        alt: "LinguaFlow multiple-choice quiz screen",
        caption: "Interactive quiz practice with instant feedback",
      },
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "MVVM",
      "Room Database",
      "Firebase Auth",
      "Cloud Firestore",
      "DataStore",
      "MPAndroidChart",
    ],
    features: [
      "Language, proficiency level, and daily learning goal onboarding",
      "Categorized lessons and searchable vocabulary bank with mastery states",
      "3D flip flashcards with basic spaced-repetition review scheduling (1-day / 7-day)",
      "Multiple-choice quizzes with XP scoring and weekly progress charts",
    ],
    implementationHighlights: [
      "Uses Room DAOs for offline vocabulary/lesson access alongside Firestore sync hooks for profile and progress.",
      "Includes seeded Spanish demo learning content for immediate exploration.",
    ],
    github: "https://github.com/malikawaisabbas7/Language-Learning-App",
    repoLabel: "Language-Learning-App",
  },
  {
    id: "flashcard-quiz",
    title: "Flashcard Quiz App",
    subtitle: "Declarative Compose Flashcard Study App (CodeAlpha)",
    category: "additional",
    badge: "CodeAlpha · Jetpack Compose",
    description:
      "A lightweight native Android flashcard quiz app built with Kotlin and Jetpack Compose for interactive active-recall question cards and score tracking.",
    overview:
      "Created for the CodeAlpha Android Development internship, Flashcard Quiz App implements an interactive card-based quiz interface in Jetpack Compose with add/edit/delete support and score progression.",
    problemStatement:
      "Students need a distraction-free mobile study tool to flip through active-recall cards and track quiz scores quickly.",
    solution:
      "Implemented a clean single-activity Jetpack Compose experience with Material 3 components and responsive state updates.",
    uiToolkit: "Jetpack Compose · Material 3",
    architecture: "Single-Activity Compose State Management",
    sdkRange: "API 24+ (Target SDK 35)",
    image: "/projects/flashcard-quiz/quiz-screen.png",
    screenshots: [
      {
        src: "/projects/flashcard-quiz/quiz-screen.png",
        alt: "Flashcard Quiz App question screen",
        caption: "Flashcard card navigation with Previous, Next, Edit, and Delete",
      },
      {
        src: "/projects/flashcard-quiz/flashcard.png",
        alt: "Flashcard Quiz App card interaction",
        caption: "Interactive question/answer reveal on card tap",
      },
    ],
    tech: ["Kotlin", "Jetpack Compose", "Material 3", "Lifecycle Compose"],
    features: [
      "Interactive flashcard question and answer reveal",
      "Previous / Next card navigation and card counter",
      "Add, edit, and delete flashcard items",
      "Clean Material 3 single-activity UI",
    ],
    implementationHighlights: [
      "Focused single-activity Jetpack Compose implementation using Material 3 and lifecycle-runtime-compose.",
    ],
    github: "https://github.com/malikawaisabbas7/Flashcard-Quiz-App",
    repoLabel: "Flashcard-Quiz-App",
  },
  {
    id: "random-quote-generator",
    title: "Random Quote Generator",
    subtitle: "Animated Dark-Themed Quote App with Native Sharing (CodeAlpha)",
    category: "additional",
    badge: "CodeAlpha · XML & Animations",
    description:
      "A dark-themed native Android app built with Kotlin and XML that surfaces inspirational quotes with fade animations, no-repeat selection, and Android Sharesheet integration.",
    overview:
      "Built during the CodeAlpha internship, Random Quote Generator combines a custom dark navy palette, fade/slide XML animations, no-repeat quote cycling, and one-tap native sharing.",
    problemStatement:
      "Delivering daily quotes cleanly requires smooth transitions, preventing back-to-back repeats, and letting users share quotes via installed apps.",
    solution:
      "Implemented Kotlin + View Binding over ConstraintLayout with curated quotes, no-repeat index tracking, XML fade animations, and Android Sharesheet intents.",
    uiToolkit: "XML Views · View Binding · ConstraintLayout · Material Components",
    architecture: "Single-Activity Kotlin with XML Animations",
    sdkRange: "API 24+ (Target SDK 35)",
    image: "/projects/quote-generator/home.png",
    screenshots: [
      {
        src: "/projects/quote-generator/home.png",
        alt: "Random Quote Generator dark theme home screen",
        caption: "Curated quote card with Prev, Next, Share, and Add Quote actions",
      },
      {
        src: "/projects/quote-generator/new-quote.png",
        alt: "Random Quote Generator displaying new quote",
        caption: "No-repeat quote cycling with fade transitions",
      },
    ],
    tech: ["Kotlin", "XML Views", "View Binding", "ConstraintLayout", "Material Components"],
    features: [
      "Curated collection of 30 inspirational quotes with author attribution",
      "No-repeat quote selection logic",
      "Smooth fade_in / fade_out XML animations",
      "One-tap quote sharing via Android native Sharesheet",
    ],
    implementationHighlights: [
      "Combines custom XML drawable gradients, font resources, and View Binding for responsive UI updates.",
    ],
    github: "https://github.com/malikawaisabbas7/Random-Quote-Generator-App",
    repoLabel: "Random-Quote-Generator-App",
  },
  {
    id: "weather-news-app",
    title: "Weather & News App",
    subtitle: "Multi-Architecture API Integration (Internship_Tasks)",
    category: "additional",
    badge: "Internship Module · Retrofit & Architectures",
    description:
      "A practical Android module integrating Open-Meteo weather and GNews REST APIs with Retrofit, implemented across MVVM, MVC, MVP, MVI, and design pattern exercises.",
    overview:
      "Part of the Internship_Tasks repository (Task 9 and architectural refactoring tasks 11–20), this module fetches live forecasts from Open-Meteo and headlines from GNews using Retrofit and location permissions, then refactors the same domain across MVVM, MVC, MVP, MVI, Repository, Singleton, Factory, and Adapter patterns.",
    problemStatement:
      "Understanding how architectural choices impact testability and coupling requires comparing multiple patterns against the same real API-driven feature set.",
    solution:
      "Built the Weather & News feature with Retrofit and Fused Location Provider, then systematically structured separate packages demonstrating MVVM, MVC, MVP, MVI, Repository, Singleton, Factory, and Adapter patterns.",
    uiToolkit: "XML Views · View Binding · RecyclerView · Glide",
    architecture: "MVVM · MVC · MVP · MVI · Repository · Factory · Adapter",
    sdkRange: "API 24+ (Target SDK 36)",
    image: "/projects/weather-news/weather.jpg",
    screenshots: [
      {
        src: "/projects/weather-news/weather.jpg",
        alt: "Weather & News App 7-day forecast screen for Islamabad",
        caption: "Current temperature, wind, humidity, and 7-day Open-Meteo forecast",
      },
      {
        src: "/projects/weather-news/news.jpg",
        alt: "Weather & News App local news feed screen",
        caption: "Local news headlines fetched via GNews REST API",
      },
      {
        src: "/projects/weather-news/location.jpg",
        alt: "Weather & News App location permission onboarding screen",
        caption: "Runtime location permission onboarding prompt",
      },
    ],
    moduleSummary: {
      packagePath: "com.example.internshiptasks.Task9_Weather_and_News_app & Tasks 11–20",
      components: [
        "RetrofitClient, WeatherApiService (Open-Meteo), NewsApiService (GNews)",
        "WeatherViewModel & NewsViewModel + WeatherRepository & NewsRepository (Task 11/16)",
        "MVC Controller, MVP Contract/Presenter, MVI State & Design Pattern variants (Tasks 12–20)",
      ],
    },
    tech: [
      "Kotlin",
      "XML Views",
      "Retrofit",
      "REST APIs",
      "Gson",
      "MVVM",
      "MVC / MVP / MVI",
      "Fused Location",
      "Glide",
    ],
    features: [
      "Weather forecasts via Open-Meteo API using device location permissions",
      "Live news feed via GNews REST API with RecyclerView & Glide",
      "Parallel implementations in MVVM, MVC, MVP, and MVI",
      "Repository, Singleton, Factory, and Adapter pattern implementations",
    ],
    implementationHighlights: [
      "Demonstrates hands-on comparison of separation of concerns across 4 UI architectures and 4 GoF/enterprise patterns on one real API codebase.",
    ],
    github:
      "https://github.com/malikawaisabbas7/Internship_Tasks/tree/main/app/src/main/java/com/example/internshiptasks/Task11_MVVM_on_WeatherApp",
    repoLabel: "Internship_Tasks (Weather & News)",
  },
  {
    id: "contacts-call-log",
    title: "Contacts & Call Log App",
    subtitle: "Content Providers, Runtime Permissions & Fragment Tabs",
    category: "additional",
    badge: "Internship Module · Content Providers",
    description:
      "An Android module inside Internship_Tasks that reads device contacts and recent call logs using Android Content Providers, runtime permissions, and tabbed Fragments.",
    overview:
      "Implemented as Task 5 inside Internship_Tasks, this module requests runtime contacts and call-log permissions and displays Recent Calls, Contacts, and Favourites inside a BottomNavigationView-driven HostActivity.",
    problemStatement:
      "Accessing user contacts and call history safely on Android requires explicit runtime permission gating and efficient ContentResolver queries.",
    solution:
      "Built a dedicated PermissionActivity flow leading into HostActivity with three fragments (RecentFragment, ContactsFragment, FavouriteFragment) backed by RecyclerView adapters.",
    uiToolkit: "XML Views · Fragments · BottomNavigationView · RecyclerView",
    architecture: "Fragment-based Navigation · Content Providers",
    sdkRange: "API 24+ (Target SDK 36)",
    screenshots: [],
    moduleSummary: {
      packagePath: "com.example.internshiptasks.Task5_PhoneCallsData",
      components: [
        "PermissionActivity & SplashActivity",
        "HostActivity with BottomNavigationView",
        "RecentFragment, ContactsFragment, FavouriteFragment + ContactAdapter & RecentAdapter",
      ],
    },
    tech: [
      "Kotlin",
      "XML Views",
      "Content Providers",
      "Runtime Permissions",
      "Fragments",
      "RecyclerView",
    ],
    features: [
      "Device contacts querying via Android Content Providers",
      "Recent call log history and favourites tabs",
      "Dedicated runtime permission handling flow",
      "Fragment switching via Material BottomNavigationView",
    ],
    implementationHighlights: [
      "Cleanly separates permission checks (PermissionActivity) from fragment presentation (HostActivity).",
    ],
    github:
      "https://github.com/malikawaisabbas7/Internship_Tasks/tree/main/app/src/main/java/com/example/internshiptasks/Task5_PhoneCallsData",
    repoLabel: "Internship_Tasks (Task 5)",
  },
  {
    id: "firebase-push-notifications",
    title: "Firebase Push Notification App",
    subtitle: "FCM Messaging Service & Notification Channels",
    category: "additional",
    badge: "Internship Module · Firebase FCM",
    description:
      "A Firebase Cloud Messaging module inside Internship_Tasks that handles incoming push payloads, FCM token callbacks, and Android O+ notification channels.",
    overview:
      "Implemented as Task 10 inside Internship_Tasks, this module extends FirebaseMessagingService to receive RemoteMessages, manage FCM tokens, create high-importance notification channels, and route taps via PendingIntent.",
    problemStatement:
      "Reliable push delivery on modern Android requires properly configured FirebaseMessagingService callbacks, NotificationChannels on API 26+, and immutable PendingIntents.",
    solution:
      "Implemented MyFirebaseMessagingService paired with FirebaseNotificationActivity using NotificationCompat and API-level channel registration.",
    uiToolkit: "XML Views · Android NotificationCompat",
    architecture: "FirebaseMessagingService · PendingIntent Routing",
    sdkRange: "API 24+ (Target SDK 36)",
    screenshots: [],
    moduleSummary: {
      packagePath: "com.example.internshiptasks.Task10_Firebase_Notification_App",
      components: [
        "MyFirebaseMessagingService (onMessageReceived, onNewToken)",
        "NotificationChannel creation for Android O+ (API 26+)",
        "FirebaseNotificationActivity launched via PendingIntent.FLAG_IMMUTABLE",
      ],
    },
    tech: [
      "Kotlin",
      "Firebase Cloud Messaging",
      "NotificationCompat",
      "Notification Channels",
      "Android Services",
    ],
    features: [
      "Handles foreground/background FCM RemoteMessage payloads",
      "Retrieves and logs refreshed FCM registration tokens",
      "Creates high-importance NotificationChannel on Android 8.0+",
      "Opens target activity safely using FLAG_IMMUTABLE PendingIntent",
    ],
    implementationHighlights: [
      "Follows modern Android PendingIntent immutability and NotificationChannel requirements.",
    ],
    github:
      "https://github.com/malikawaisabbas7/Internship_Tasks/tree/main/app/src/main/java/com/example/internshiptasks/Task10_Firebase_Notification_App",
    repoLabel: "Internship_Tasks (Task 10)",
  },
];
