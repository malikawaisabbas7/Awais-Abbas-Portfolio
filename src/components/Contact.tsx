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
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";

type Status = "idle" | "sending" | "sent" | "error";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "malikawaisabbas7@gmail.com",
    href: "mailto:malikawaisabbas7@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+92 325 1296628",
    href: "tel:+923251296628",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Mianwali, Punjab, Pakistan",
    href: "https://maps.google.com/?q=Mianwali,Punjab,Pakistan",
  },
];

const socials = [
  {
    icon: FaGithub,
    href: "https://github.com/malikawaisabbas7",
    label: "GitHub",
  },
  {
    icon: FaLinkedin,
    href: "https://linkedin.com/in/awaisabbas7",
    label: "LinkedIn",
  },
];

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);

  const [status, setStatus] = useState<Status>("idle");

  const [errors, setErrors] = useState<Record<string, string>>({});

    const clearError = (field: string) => {
    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const validateForm = (
    name: string,
    email: string,
    subject: string,
    message: string
  ) => {
    const newErrors: Record<string, string> = {};

    if (!name.trim())
      newErrors.name = "Please enter your name.";

    if (!email.trim())
      newErrors.email = "Please enter your email.";

    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Enter a valid email address.";

    if (!subject.trim())
      newErrors.subject = "Please enter a subject.";

    else if (subject.length < 5)
      newErrors.subject = "Subject should be at least 5 characters.";

    if (!message.trim())
      newErrors.message = "Please enter your message.";

    else if (message.length < 20)
      newErrors.message =
        "Message should contain at least 20 characters.";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
    const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    if (!formRef.current) return;

    const formData = new FormData(formRef.current);

    const name = String(formData.get("name"));
    const email = String(formData.get("email"));
    const subject = String(formData.get("subject"));
    const message = String(formData.get("message"));

    const isValid = validateForm(
      name,
      email,
      subject,
      message
    );

    if (!isValid) return;

    try {

      setStatus("sending");

      /**
       * EMAILJS
       *
       * Replace these three values with your EmailJS values
       */

      await emailjs.sendForm(

        "YOUR_SERVICE_ID",

        "YOUR_TEMPLATE_ID",

        formRef.current,

        "YOUR_PUBLIC_KEY"

      );

      setStatus("sent");

      formRef.current.reset();

      setErrors({});

      setTimeout(() => {
        setStatus("idle");
      }, 3000);

    } catch (error) {

      console.error(error);

      setStatus("error");

      setTimeout(() => {

        setStatus("idle");

      }, 4000);

    }

  };

  return (
  <section
    id="contact"
    className="section-pad relative overflow-hidden"
  >
    <div className="mx-auto max-w-6xl px-6">

      <SectionHeading
        eyebrow="Get In Touch"
        title="Let's Work Together"
        subtitle="Have an Android opportunity, freelance project, or collaboration in mind? I'd love to hear from you."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">

        {/* LEFT SIDE */}

        <motion.div
  initial={{ opacity: 0, x: -24 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="space-y-5"
>
  {/* Contact Cards */}

  {contactInfo.map((c) => (
    <motion.a
      key={c.label}
      href={c.href}
      target={c.label === "Location" ? "_blank" : undefined}
      rel="noopener noreferrer"
      whileHover={{ scale: 1.02 }}
      className="glass flex items-center gap-4 rounded-2xl p-5 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/20"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
        <c.icon size={20} />
      </div>

      <div>
        <p className="text-xs uppercase tracking-wider text-muted">
          {c.label}
        </p>

        <p className="text-sm font-semibold transition-colors hover:text-primary">
          {c.value}
        </p>
      </div>
    </motion.a>
  ))}

  {/* Social Buttons */}

  <div className="pt-4">
    <h4 className="mb-3 text-sm font-semibold">
      Connect with me
    </h4>

    <div className="flex gap-3">
      {socials.map((s) => (
        <MagneticButton
          key={s.label}
          as="a"
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          title={s.label}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-card/50 transition-all hover:border-primary hover:bg-primary hover:text-white"
        >
          <s.icon size={20} />
        </MagneticButton>
      ))}
    </div>
  </div>

  {/* Resume Button */}

  <a
    href="/resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="mt-6 flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-transform hover:scale-[1.02]"
  >
    📄 Download Resume
  </a>
</motion.div>

          <motion.form
  ref={formRef}
  initial={{ opacity: 0, x: 30 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: .6 }}
  onSubmit={handleSubmit}
  noValidate
  className="glass rounded-3xl p-6 sm:p-8 space-y-6"
>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-muted">
                  Name
                </label>
               <input
  id="name"
  name="name"
  type="text"
  placeholder="John Doe"
  required
  autoComplete="name"
  aria-label="Your Name"
  onChange={() => clearError("name")}
  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
/>
                {errors.name && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 text-xs text-highlight">
                    {errors.name}
                  </motion.p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-muted">
                  Email
                </label>
                <input
  id="email"
  name="email"
  type="email"
  placeholder="john@example.com"
  required
  autoComplete="email"
  aria-label="Email Address"
  onChange={() => clearError("email")}
  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
/>
                {errors.email && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 text-xs text-highlight">
                    {errors.email}
                  </motion.p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-muted">
                Subject
              </label>
              <input
  id="subject"
  name="subject"
  type="text"
  required
  placeholder="Android Developer Opportunity"
  aria-label="Subject"
  onChange={() => clearError("subject")}
  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
/>
              {errors.subject && (
  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="mt-1 text-xs text-highlight"
  >
    {errors.subject}
  </motion.p>
)}
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-muted">
                Message
              </label>
              <textarea
  id="message"
  name="message"
  rows={6}
  required
  aria-label="Message"
  placeholder="Hi Awais,

I found your portfolio and would love to discuss an Android Developer opportunity with you..."
  onChange={() => clearError("message")}
  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
/>
              {errors.message && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 text-xs text-highlight">
                  {errors.message}
                </motion.p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              data-cursor-hover
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-transform hover:scale-[1.01] disabled:opacity-60"
            >
              {status === "sending" && <Loader2 size={16} className="animate-spin" />}
              {status === "sent" && <CheckCircle2 size={16} />}
              {status === "idle" && <Send size={16} />}
              {status === "sending" ? "Sending..." : status === "sent" ? "✓ Message Sent Successfully" : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
