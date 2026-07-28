import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import ThemeProvider from "@/components/ThemeProvider";
import Loader from "@/components/Loader";

export const metadata: Metadata = {
  title: " Awais Abbas | Software Engineer & Android Developer",
  description:
    " Awais Abbas — Software Engineer specializing in Android & Kotlin development. Building modern, high-performance mobile applications with clean architecture and delightful UX.",
  keywords: [
    " Awais Abbas",
    "Android Developer",
    "Kotlin Developer",
    "Software Engineer",
    "Mobile App Developer",
    "Portfolio",
  ],
  authors: [{ name: " Awais Abbas" }],
  openGraph: {
    title: " Awais Abbas | Software Engineer & Android Developer",
    description:
      "Software Engineer specializing in Android & Kotlin development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/30 selection:text-foreground">
        <ThemeProvider>
          <Loader />
          <ScrollProgress />
          <CustomCursor />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
