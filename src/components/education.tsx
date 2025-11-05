"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

const GraduationCapIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5"
  >
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
)

export function Education() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section className="relative py-24 px-4" id="education">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-balance">{t.education.title}</h2>

        <div className="space-y-8">
          {t.education.items.map((item, index) => (
            <div key={index} className="relative pl-8 pb-8 border-l-2 border-blue-500/30 last:pb-0">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-background" />

              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="text-blue-500 mt-1 flex-shrink-0">
                    <GraduationCapIcon />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{item.degree}</h3>
                    <div className="text-muted-foreground font-mono text-sm">{item.institution}</div>
                    <div className="text-muted-foreground text-sm mt-1">{item.period}</div>
                    {item.grade && <div className="text-blue-500 font-mono text-sm mt-2">{item.grade}</div>}
                  </div>
                </div>

                {item.focus && <p className="text-muted-foreground mt-4">{item.focus}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
