"use client";

import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";

import Obfuscate from "react-obfuscate";

const MailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5 sm:w-6 sm:h-6"
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5 sm:w-6 sm:h-6"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5 sm:w-6 sm:h-6"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MapPinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5 sm:w-6 sm:h-6"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export function Contact() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8"
      id="contact"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 md:mb-12 text-balance">
          {t.contact.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <a
            href="mailto:bjoern.metzger@outlook.com"
            className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6 bg-card border border-border rounded-lg hover:border-emerald-500/50 transition-colors group"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors flex-shrink-0">
              <div className="text-emerald-500">
                <MailIcon />
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm text-muted-foreground">
                {t.contact.email}
              </div>
              <div className="font-mono text-sm sm:text-base truncate">
                <Obfuscate
                  email="contact@bjoernmetzger.com"
                  headers={{
                    subject: "contact via portfolio",
                    body: "Down with the machines!",
                  }}
                />
              </div>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/björn-metzger-67778b250"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6 bg-card border border-border rounded-lg hover:border-blue-500/50 transition-colors group"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors flex-shrink-0">
              <div className="text-blue-500">
                <LinkedinIcon />
              </div>
            </div>
            <div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                LinkedIn
              </div>
              <div className="font-mono text-sm sm:text-base">
                Björn Metzger
              </div>
            </div>
          </a>

          <div className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6 bg-card border border-border rounded-lg">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0">
              <div className="text-amber-500">
                <PhoneIcon />
              </div>
            </div>
            <div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                {t.contact.phone}
              </div>
              <div className="font-mono text-sm sm:text-base">
                <Obfuscate tel="+49 176 846 56161" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6 bg-card border border-border rounded-lg">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
              <div className="text-emerald-500">
                <MapPinIcon />
              </div>
            </div>
            <div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                {t.contact.location}
              </div>
              <div className="font-mono text-sm sm:text-base">
                Bad Krozingen, Deutschland
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 md:mt-12 text-center text-muted-foreground">
          <p className="font-mono text-xs sm:text-sm">
            © 2025 Björn Metzger. {t.contact.rights}
          </p>
        </div>
      </div>
    </section>
  );
}
