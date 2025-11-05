"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

export function Skills() {
  const { language } = useLanguage()
  const t = translations[language]

  const skillCategories = [
    {
      title: t.skills.programming,
      skills: ["C++", "C", "C#", "Java", "Python"],
      color: "emerald",
    },
    {
      title: t.skills.embedded,
      skills: ["Microcontrollers", "Firmware", "Control Systems", "Sensors", "PCB Design"],
      color: "blue",
    },
    {
      title: t.skills.tools,
      skills: ["Altium Designer", "AutoCAD", "Jira", "Confluence", "Git"],
      color: "amber",
    },
  ]

  return (
    <section className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8" id="skills">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 md:mb-12 text-balance">
          {t.skills.title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="space-y-3 sm:space-y-4">
              <h3 className={`text-lg sm:text-xl font-bold text-${category.color}-500`}>{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className={`px-2.5 py-1 sm:px-3 sm:py-1.5 bg-${category.color}-500/10 text-${category.color}-500 rounded-md text-xs sm:text-sm font-mono border border-${category.color}-500/20`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 md:mt-12 p-4 sm:p-6 bg-card border border-border rounded-lg">
          <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{t.skills.languagesTitle}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div>
              <div className="font-mono text-xs sm:text-sm text-muted-foreground mb-1">Deutsch</div>
              <div className="text-base sm:text-lg font-bold">{t.skills.languageNative}</div>
            </div>
            <div>
              <div className="font-mono text-xs sm:text-sm text-muted-foreground mb-1">English</div>
              <div className="text-base sm:text-lg font-bold">{t.skills.languageFluent}</div>
            </div>
            <div>
              <div className="font-mono text-xs sm:text-sm text-muted-foreground mb-1">Afrikaans</div>
              <div className="text-base sm:text-lg font-bold">{t.skills.languageProficient}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
