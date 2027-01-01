"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Download,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { siteConfig } from "@/data/content";
import SectionHeading from "./SectionHeading";
import { easeOutExpo, viewportOnce } from "@/lib/motion";

type Status = "idle" | "sending" | "sent" | "error" | "unconfigured";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

const hasEmailJsConfig =
  Boolean(EMAILJS_SERVICE_ID) &&
  Boolean(EMAILJS_TEMPLATE_ID) &&
  Boolean(EMAILJS_PUBLIC_KEY);

const contactCards = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.location,
    href: "https://maps.google.com/?q=Rawalpindi,Pakistan",
    external: true,
  },
];

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draftMailto, setDraftMailto] = useState<string>(
    `mailto:${siteConfig.email}?subject=${encodeURIComponent("Android Developer Opportunity")}`
  );

  const clearError = (field: string) => {
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validateForm = (
    name: string,
    email: string,
    subject: string,
    message: string
  ) => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = "Please enter your name.";

    if (!email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    } else if (subject.trim().length < 4) {
      newErrors.subject = "Subject should be at least 4 characters.";
    }

    if (!message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (message.trim().length < 15) {
      newErrors.message = "Message should contain at least 15 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const subject = String(formData.get("subject") ?? "");
    const message = String(formData.get("message") ?? "");

    if (!validateForm(name, email, subject, message)) return;

    const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    setDraftMailto(mailtoHref);

    if (!hasEmailJsConfig) {
      setStatus("unconfigured");
      return;
    }

    try {
      setStatus("sending");
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
      formRef.current.reset();
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="section-pad border-t border-[#26364D] bg-[#111C2E]/40"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Have an Android App Idea? Let's Build It Together."
          subtitle="I'm open to junior Android development opportunities and freelance projects. Let's discuss your idea and explore how I can help."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          {/* Left: Direct Contact Details & Links */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.48, ease: easeOutExpo }}
            className="space-y-4"
          >
            {contactCards.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -3 }}
                className="surface-card surface-card-hover flex items-center justify-between gap-3 rounded-2xl p-4 sm:p-5"
              >
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="flex min-w-0 flex-1 items-center gap-3.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 text-secondary">
                    <item.icon size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      {item.label}
                    </p>
                    <p className="truncate text-sm font-semibold text-foreground hover:text-secondary">
                      {item.value}
                    </p>
                  </div>
                </a>

                {item.label === "Email" && (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#26364D] bg-[#F3F6FC] px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {copied ? (
                      <>
                        <Check size={13} className="text-secondary" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> Copy
                      </>
                    )}
                  </motion.button>
                )}
              </motion.div>
            ))}

            {/* Social & CV Box */}
            <div className="surface-card rounded-2xl p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Profiles & Resume
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#26364D] bg-[#F3F6FC] px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-secondary"
                >
                  <FaGithub size={16} />
                  GitHub
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#26364D] bg-[#F3F6FC] px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-secondary"
                >
                  <FaLinkedin size={16} />
                  LinkedIn
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={siteConfig.cvPath}
                  download={siteConfig.cvDownloadName}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-[#F3F6FC] shadow-md shadow-primary/20 transition-colors hover:bg-primary/90"
                >
                  <Download size={15} />
                  Download CV
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.48, delay: 0.06, ease: easeOutExpo }}
            className="surface-card space-y-5 rounded-2xl p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-muted"
                >
                  Name <span className="text-secondary">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  onChange={() => clearError("name")}
                  className="w-full rounded-xl border border-[#26364D] bg-[#F3F6FC] px-4 py-3 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-muted"
                >
                  Email <span className="text-secondary">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  onChange={() => clearError("email")}
                  className="w-full rounded-xl border border-[#26364D] bg-[#F3F6FC] px-4 py-3 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-muted"
              >
                Subject <span className="text-secondary">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                placeholder="Junior Android Developer Opportunity / Freelance App"
                onChange={() => clearError("subject")}
                className="w-full rounded-xl border border-[#26364D] bg-[#F3F6FC] px-4 py-3 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-muted"
              >
                Message <span className="text-secondary">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                placeholder="Hi Awais, I'd like to discuss an Android role or project..."
                onChange={() => clearError("message")}
                className="w-full resize-none rounded-xl border border-[#26364D] bg-[#F3F6FC] px-4 py-3 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            {status === "sent" && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-300"
              >
                <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                <span>
                  Your message has been submitted successfully. I&apos;ll get
                  back to you soon.
                </span>
              </div>
            )}

            {(status === "error" || status === "unconfigured") && (
              <div
                role="alert"
                className="space-y-2.5 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3.5 text-xs text-amber-200"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <span>
                    {status === "unconfigured"
                      ? "Direct web form delivery is not configured yet in this deployment. Send your message directly via your email app below:"
                      : "Could not deliver the form via EmailJS right now. You can send your validated message directly via your email app:"}
                  </span>
                </div>
                <a
                  href={draftMailto}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400/20 px-3 py-1.5 font-semibold text-amber-100 hover:bg-amber-400/30"
                >
                  Open in Email App <ExternalLink size={13} />
                </a>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                disabled={status === "sending"}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-[#F3F6FC] shadow-lg shadow-primary/20 transition-colors hover:bg-primary/90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#26364D] bg-[#F3F6FC] px-4 py-3.5 text-sm font-medium text-muted transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <Mail size={15} />
                Direct Email
              </motion.a>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
