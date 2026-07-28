"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Mail, ArrowDown } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

const roles = ["Kotlin Developer", "Android Developer", "Software Engineer", "Clean Architecture Enthusiast"];

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (index === words.length) setIndex(0);

    if (subIndex === words[index].length + 1 && !deleting) {
      const timeout = setTimeout(() => setDeleting(true), 1400);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (deleting ? -1 : 1)),
      deleting ? 40 : 90
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, words]);

  return words[index].substring(0, subIndex);
}

export default function Hero() {
  const text = useTypewriter(roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      {/* animated gradient background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-background via-background to-card" />
      <div className="absolute inset-0 -z-10 animate-gradient bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.25),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(124,58,237,0.22),transparent_40%),radial-gradient(circle_at_50%_80%,rgba(34,197,94,0.15),transparent_45%)]" />

      {/* floating shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-float absolute left-[8%] top-[22%] h-24 w-24 rounded-2xl border border-primary/30 bg-primary/5 backdrop-blur-sm sm:h-32 sm:w-32" />
        <div className="animate-float-slow absolute right-[10%] top-[15%] h-16 w-16 rounded-full border border-secondary/40 bg-secondary/10 sm:h-20 sm:w-20" />
        <div className="animate-float absolute bottom-[15%] left-[15%] h-20 w-20 rotate-45 border border-accent/30 bg-accent/5 sm:h-24 sm:w-24" style={{ animationDelay: "1.5s" }} />
        <div className="animate-float-slow absolute bottom-[25%] right-[15%] h-28 w-28 rounded-full border border-highlight/30 bg-highlight/5" style={{ animationDelay: "2.2s" }} />
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary/60 animate-float-slow"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 6) * 0.7}s`,
              animationDuration: `${6 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

        

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="inline-flex items-center rounded-full bg-green-500/10 px-4 py-2 text-green-400 border border-green-500/30">
            🟢 Available for Android Opportunities
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center rounded-full bg-green-500/10 px-4 py-2 text-green-400 border border-green-500/30"
          >
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-extrabold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="gradient-text"> Malik Awais Abbas</span>
          </motion.h1>


          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 h-9 font-mono text-lg text-primary sm:text-xl"
          >
            <span>&gt; {text}</span>
            <span className="animate-pulse">|</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-6 max-w-lg text-muted"
          >
          Android Developer passionate about building modern, scalable mobile applications using Kotlin, Jetpack Compose, MVVM, Room, Firebase, and REST APIs.

I focus on clean architecture, intuitive user experiences, and writing production-ready code.
                    </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-4"
            
          >
            <MagneticButton
              as="a"
              href="/resume.pdf"
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25"
           
           >
            
              <Download size={17} /> Download  Resume
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              className="flex items-center gap-2 rounded-full border border-white/15 bg-card/50 px-7 py-3.5 text-sm font-semibold backdrop-blur-sm transition-colors hover:border-primary/50"
            >
              <Mail size={17} /> Let&apos;s Talk
            </MagneticButton>
            <div className="flex items-center gap-3">
              <MagneticButton
                as="a"
                href="https://github.com/malikawaisabbas7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-card/50 backdrop-blur-sm transition-colors hover:border-primary/50"
              >
                <FaGithub size={18} />
              </MagneticButton>
              <MagneticButton
                as="a"
                href="https://linkedin.com/in/malikawaisabbas7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-card/50 backdrop-blur-sm transition-colors hover:border-primary/50"
              >
                <FaLinkedin size={18} />
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto aspect-square w-full max-w-lg"
        >
          <div className="absolute inset-0 animate-gradient rounded-[2.5rem] bg-gradient-to-br from-primary via-secondary to-accent opacity-70 blur-2xl" />

<div className="gradient-border relative h-full w-full overflow-hidden rounded-[2.5rem] shadow-2xl shadow-primary/30">
  <Image
    src="/profile.png"
    alt="Malik Awais Abbas"
    fill
    priority
    className="object-cover border-4 border-white/10"
    
  />
</div>
          
          </motion.div>

       <div className="mt-8 space-y-4">

    <div className="grid grid-cols-2 gap-4">

        <div className="glass rounded-2xl p-5 text-center">

            <h3 className="text-4xl font-bold text-primary">
                5+
            </h3>

            <p className="text-sm text-muted">
                Android Projects
            </p>

        </div>

        <div className="glass rounded-2xl p-5 text-center">

            <h3 className="text-3xl font-bold text-primary">
                2+
            </h3>

            <p className="text-sm text-muted">
                Years Learning
            </p>

        </div>

        <div className="glass rounded-2xl p-5 text-center">

            <h3 className="text-3xl font-bold text-primary">
                Clean
            </h3>

            <p className="text-sm text-muted">
                Architecture
            </p>

        </div>
    </div>

</div>
      </div>


        <div className="glass rounded-2xl p-5">

<h4 className="mb-4 font-semibold">
Tech Stack
</h4>

<div className="flex flex-wrap gap-2">

{[
"Kotlin",
"Compose",
"MVVM",
"Room",
"Firebase",
"REST API"
].map((skill)=>(

<span
key={skill}
className="rounded-full bg-primary/10 px-3 py-1 text-sm"
>

{skill}

</span>

))}

</div>

</div>
      <motion.a
        href="#about"
        data-cursor-hover
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}
