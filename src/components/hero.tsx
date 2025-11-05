"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

export function Hero() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6">
        <div className="inline-block">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold tracking-tight text-balance">
            Björn Metzger
          </h1>
          <div className="h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-amber-500 mt-2 sm:mt-4 rounded-full" />
        </div>

        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground font-mono">{t.hero.title}</p>

        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {t.hero.subtitle}
        </p>

        <div className="flex flex-wrap gap-2 sm:gap-3 justify-center pt-2 sm:pt-4">
          <span className="px-3 py-1.5 sm:px-4 sm:py-2 bg-emerald-500/10 text-emerald-500 rounded-full text-xs sm:text-sm font-mono border border-emerald-500/20">
            Embedded Systems
          </span>
          <span className="px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-500/10 text-blue-500 rounded-full text-xs sm:text-sm font-mono border border-blue-500/20">
            C++ / C
          </span>
          <span className="px-3 py-1.5 sm:px-4 sm:py-2 bg-amber-500/10 text-amber-500 rounded-full text-xs sm:text-sm font-mono border border-amber-500/20">
            Leadership
          </span>
        </div>
      </div>
    </section>
  )
}
