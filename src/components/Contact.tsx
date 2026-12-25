"use client";

import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "./Icons";
import { profileData } from "@/data/profile";

const socialIconMap = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  "X (Twitter)": TwitterIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
};

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      setStatus("error");
      setFeedbackMessage("Please fill out all fields before sending.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setFeedbackMessage("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    setStatus("idle");
    setFeedbackMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success === true) {
        setStatus("success");
        setFeedbackMessage(
          "Message delivered! Thank you for reaching out—I will reply soon."
        );
        form.reset();
      } else {
        setStatus("error");
        setFeedbackMessage(
          data?.message ||
            "The form service could not process your request right now. Please email me directly."
        );
      }
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "Unable to reach the form service from your network. Please email me directly at " +
          profileData.email
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact-me"
      className="py-10 md:py-16 scroll-mt-20 border-t border-white/5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-secondary">
              Contact
            </p>
            <h2 className="headline-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              Let&apos;s connect and{" "}
              <span className="text-secondary">build together</span>.
            </h2>
            <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
              Open to internships, entry-level developer opportunities, and
              collaborative full-stack or backend projects.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <a
              href={`mailto:${profileData.email}`}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-secondary/40 transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0">
                <Mail size={17} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-mono uppercase text-white/50">Email</p>
                <p className="text-xs sm:text-sm text-white truncate">
                  {profileData.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${profileData.phone}`}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-secondary/40 transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0">
                <Phone size={17} />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase text-white/50">Phone</p>
                <p className="text-xs sm:text-sm text-white">
                  {profileData.phone}
                </p>
              </div>
            </a>

            <a
              href={profileData.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-secondary/40 transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0">
                <MessageCircle size={17} />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase text-white/50">
                  WhatsApp
                </p>
                <p className="text-xs sm:text-sm text-white">
                  {profileData.whatsapp}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="w-9 h-9 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0">
                <MapPin size={17} />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase text-white/50">
                  Location
                </p>
                <p className="text-xs sm:text-sm text-white">
                  {profileData.location}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {profileData.socialLinks.map((social) => {
              const Icon =
                socialIconMap[social.name as keyof typeof socialIconMap] ||
                GithubIcon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white/80 hover:text-secondary hover:border-secondary/40 transition-colors"
                >
                  <Icon size={14} />
                  <span>{social.name}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 md:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <input
              type="hidden"
              name="access_key"
              value={profileData.web3FormsAccessKey}
            />
            <input
              type="hidden"
              name="from_name"
              value="Himel Portfolio Contact"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono text-white/65 uppercase tracking-wider"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  className="w-full bg-white/[0.04] border border-white/15 rounded-xl px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-white/35 focus:outline-none focus:border-secondary transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono text-white/65 uppercase tracking-wider"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  className="w-full bg-white/[0.04] border border-white/15 rounded-xl px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-white/35 focus:outline-none focus:border-secondary transition-colors"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono text-white/65 uppercase tracking-wider"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                required
                className="w-full bg-white/[0.04] border border-white/15 rounded-xl px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-white/35 focus:outline-none focus:border-secondary transition-colors"
                placeholder="Opportunity or Project Inquiry"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono text-white/65 uppercase tracking-wider"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                name="message"
                required
                className="w-full bg-white/[0.04] border border-white/15 rounded-xl px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-white/35 focus:outline-none focus:border-secondary transition-colors resize-y"
                placeholder="Tell me a bit about your message..."
              />
            </div>

            {status === "success" && (
              <div
                role="status"
                className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm"
              >
                {feedbackMessage}
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm space-y-2"
              >
                <p>{feedbackMessage}</p>
                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-block font-mono text-xs underline text-white"
                >
                  Open Email Client ({profileData.email})
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-secondary text-white headline-font font-semibold py-4 rounded-xl flex items-center justify-center gap-2.5 hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              {isSubmitting ? (
                "Sending..."
              ) : (
                <>
                  Send Message <Send size={18} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
