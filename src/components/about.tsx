"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

export function About() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8" id="about">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 md:mb-12 text-balance">
          {t.about.title}
        </h2>

        <div className="space-y-4 sm:space-y-6 text-base sm:text-lg leading-relaxed text-muted-foreground">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-10 md:mt-12">
          <div className="p-4 sm:p-6 bg-card border border-border rounded-lg">
            <div className="text-2xl sm:text-3xl font-bold text-emerald-500 mb-2">2.3</div>
            <div className="text-xs sm:text-sm text-muted-foreground">{t.about.grade}</div>
          </div>

          <div className="p-4 sm:p-6 bg-card border border-border rounded-lg">
            <div className="text-2xl sm:text-3xl font-bold text-blue-500 mb-2">3+</div>
            <div className="text-xs sm:text-sm text-muted-foreground">{t.about.years}</div>
          </div>

          <div className="p-4 sm:p-6 bg-card border border-border rounded-lg">
            <div className="text-2xl sm:text-3xl font-bold text-amber-500 mb-2">3</div>
            <div className="text-xs sm:text-sm text-muted-foreground">{t.about.languages}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
