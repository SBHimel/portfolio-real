import Link from "next/link";
import { Mail } from "lucide-react";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "./Icons";
import { profileData } from "@/data/profile";

const iconMap = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  "X (Twitter)": TwitterIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
};

const footerLinks = [
  { label: "About", href: "/#about-me" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/projects" },
  { label: "Learning Journey", href: "/#learning-journey" },
  { label: "Blog", href: "/#blog" },
  { label: "Contact", href: "/#contact-me" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background/80 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <Link
              href="/"
              className="headline-font text-lg font-bold text-white inline-flex items-center gap-2"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
              {profileData.fullName}
            </Link>
            <p className="text-sm text-on-surface-variant max-w-md">
              {profileData.designation} · Backend Development, Database-Driven
              Applications &amp; Full-Stack Web Apps.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/70 hover:text-secondary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs font-mono text-white/50">
            © {new Date().getFullYear()} {profileData.fullName}. Built with Next.js &amp; TypeScript.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {profileData.socialLinks.map((social) => {
              const Icon =
                iconMap[social.name as keyof typeof iconMap] || GithubIcon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="p-2 rounded-lg bg-white/[0.03] border border-white/10 text-white/70 hover:text-secondary hover:border-secondary/40 transition-colors"
                >
                  <Icon size={16} />
                </a>
              );
            })}
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Email"
              title={profileData.email}
              className="p-2 rounded-lg bg-white/[0.03] border border-white/10 text-white/70 hover:text-secondary hover:border-secondary/40 transition-colors"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
