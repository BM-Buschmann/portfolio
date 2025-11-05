"use client"

import { useLanguage } from "@/lib/language-context"

const LanguagesIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3 h-3 sm:w-4 sm:h-4"
  >
    <path d="m5 8 6 6" />
    <path d="m4 14 6-6 2-3" />
    <path d="M2 5h12" />
    <path d="M7 2h1" />
    <path d="m22 22-5-10-5 10" />
    <path d="M14 18h6" />
  </svg>
)

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  const languages = [
    { code: "en", label: "EN" },
    { code: "de", label: "DE" },
    { code: "af", label: "AF" },
  ]

  return (
    <div className="flex items-center gap-1 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-1">
      <div className="text-muted-foreground px-1">
        <LanguagesIcon />
      </div>
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code as "en" | "de" | "af")}
          className={`px-2 py-1 rounded text-xs font-mono transition-all ${
            language === lang.code
              ? "bg-emerald-500 text-white shadow-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  )
}
