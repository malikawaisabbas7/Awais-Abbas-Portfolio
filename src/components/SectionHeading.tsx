"use client";

import { motion } from "framer-motion";
import { easeOutExpo, viewportOnce } from "@/lib/motion";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const words = title.split(" ");

  return (
    <div
      className={`mb-12 flex flex-col sm:mb-14 ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      }`}
    >
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.4, ease: easeOutExpo }}
        className="animate-shiny-badge mb-3 inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-secondary"
      >
        <span className="h-px w-4 bg-secondary" />
        {eyebrow}
      </motion.span>

      <h2
        aria-label={title}
        className="max-w-4xl text-3xl font-bold leading-[1.12] tracking-[-0.035em] text-foreground sm:text-4xl md:text-[2.75rem]"
      >
        {words.map((word, idx) => (
          <motion.span
            key={`${word}-${idx}`}
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={viewportOnce}
            transition={{
              duration: 0.48,
              delay: Math.min(idx * 0.055, 0.35),
              ease: easeOutExpo,
            }}
            className="inline-block whitespace-pre"
          >
            {word}
            {idx < words.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </h2>

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.55, delay: 0.14, ease: easeOutExpo }}
        style={{ transformOrigin: align === "center" ? "center" : "left" }}
        className="mt-3 h-0.5 w-16 rounded-full bg-gradient-to-r from-primary to-secondary"
      />

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.45, delay: 0.16, ease: easeOutExpo }}
          className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base sm:leading-8"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
