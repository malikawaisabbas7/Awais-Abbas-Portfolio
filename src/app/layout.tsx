import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://awaisabbas.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Awais Abbas — Android Developer | Kotlin & Jetpack Compose",
  description:
    "Awais Abbas is an Android Developer focused on Kotlin, Jetpack Compose, and maintainable native Android applications. Explore engineering projects, architecture, and development experience.",
  keywords: [
    "Awais Abbas",
    "Android Developer",
    "Kotlin Developer",
    "Native Android Development",
    "Jetpack Compose",
    "MVVM Android",
    "Bluetooth Low Energy Android",
    "Media3 ExoPlayer",
    "Junior Android Developer",
    "Software Engineer Pakistan",
  ],
  authors: [{ name: "Awais Abbas", url: siteUrl }],
  creator: "Awais Abbas",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Awais Abbas — Android Developer | Kotlin & Jetpack Compose",
    description:
      "Explore the Android development portfolio of Awais Abbas, showcasing Kotlin applications, modern Android architecture, mobile projects, and software development skills.",
    url: siteUrl,
    siteName: "Awais Abbas — Android Developer Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/projects/spin-wheel/wheel-v2.png",
        width: 1080,
        height: 2400,
        alt: "SpinDecisionWheel Android application built by Awais Abbas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Awais Abbas | Android Developer | Kotlin & Android Apps",
    description:
      "Explore the Android development portfolio of Awais Abbas, showcasing Kotlin applications, modern Android architecture, mobile projects, and software development skills.",
    images: ["/projects/spin-wheel/wheel-v2.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#1E2640",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Awais Abbas",
  url: siteUrl,
  image: `${siteUrl}/profile.png`,
  jobTitle: "Android Developer",
  description:
    "Software Engineering graduate specializing in Kotlin and native Android application development.",
  email: "mailto:malikawaisabbas7@gmail.com",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Mianwali",
  },
  sameAs: [
    "https://github.com/malikawaisabbas7",
    "https://www.linkedin.com/in/awaisabbas7/",
  ],
  knowsAbout: [
    "Kotlin",
    "Java",
    "Android SDK",
    "Jetpack Compose",
    "XML Layouts",
    "MVVM",
    "Room Database",
    "Bluetooth Low Energy",
    "Media3 ExoPlayer",
    "Hilt",
    "Koin",
    "Firebase",
    "Retrofit",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/30 selection:text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionConfig reducedMotion="user">
          <CustomCursor />
          <ScrollProgress />
          {children}
          <BackToTop />
        </MotionConfig>
      </body>
    </html>
  );
}
