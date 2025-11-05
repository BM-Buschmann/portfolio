"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

const BriefcaseIcon = () => (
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
    className="w-4 h-4 sm:w-5 sm:h-5"
  >
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
)

export function Experience() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8" id="experience">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 md:mb-12 text-balance">
          {t.experience.title}
        </h2>

        <div className="space-y-6 sm:space-y-8">
          {t.experience.items.map((item, index) => (
            <div key={index} className="relative pl-6 sm:pl-8 pb-6 sm:pb-8 border-l-2 border-emerald-500/30 last:pb-0">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-background" />

              <div className="space-y-2">
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="text-emerald-500 mt-1 flex-shrink-0">
                    <BriefcaseIcon />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-bold">{item.title}</h3>
                    <div className="text-muted-foreground font-mono text-xs sm:text-sm">{item.company}</div>
                    <div className="text-muted-foreground text-xs sm:text-sm mt-1">{item.period}</div>
                  </div>
                </div>

                <ul className="space-y-2 mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground">
                  {item.description.map((desc, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-emerald-500 mt-1.5 flex-shrink-0">▸</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
