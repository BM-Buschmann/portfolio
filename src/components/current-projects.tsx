"use client"

import { useLanguage } from "@/lib/language-context"

const translations = {
  en: {
    title: "Current Projects",
    subtitle: "What I'm working on right now",
    projects: [
      {
        title: "Electrical Engineer / Project Engineer",
        company: "IKA Works",
        department: "Research & Development",
        location: "Staufen, Germany",
        period: "September 2022 - Present",
        description:
          "Leading embedded systems development and innovative product solutions in laboratory and analytical technology.",
        highlights: [
          "Developing embedded software for analytical instruments",
          "Project management for R&D initiatives",
          "Microcontroller programming and control systems",
          "Innovation in laboratory equipment technology",
        ],
        color: "emerald",
      },
      {
        title: "Master's Student - General Management",
        company: "Steinbeis School of International Business and Entrepreneurship (SIBE)",
        department: "General Management Program",
        location: "Germany",
        period: "2025 - Present",
        description:
          "Pursuing advanced management education to complement technical expertise with business acumen and leadership skills.",
        highlights: [
          "Strategic management and business development",
          "International business practices",
          "Leadership and organizational management",
          "Bridging engineering and business perspectives",
        ],
        color: "blue",
      },
    ],
  },
  de: {
    title: "Aktuelle Projekte",
    subtitle: "Woran ich gerade arbeite",
    projects: [
      {
        title: "Elektroingenieur / Projektingenieur",
        company: "IKA Works",
        department: "Forschung & Entwicklung",
        location: "Staufen, Deutschland",
        period: "September 2022 - Heute",
        description:
          "Leitung der Entwicklung eingebetteter Systeme und innovativer Produktlösungen in der Labor- und Analysetechnik.",
        highlights: [
          "Entwicklung von Embedded Software für Analysegeräte",
          "Projektmanagement für F&E-Initiativen",
          "Mikrocontroller-Programmierung und Regelungssysteme",
          "Innovation in der Laborgerätetechnologie",
        ],
        color: "emerald",
      },
      {
        title: "Masterstudent - General Management",
        company: "Steinbeis School of International Business and Entrepreneurship (SIBE)",
        department: "General Management Programm",
        location: "Deutschland",
        period: "2025 - Heute",
        description:
          "Vertiefung der Managementausbildung zur Ergänzung technischer Expertise mit betriebswirtschaftlichem Know-how und Führungskompetenzen.",
        highlights: [
          "Strategisches Management und Geschäftsentwicklung",
          "Internationale Geschäftspraktiken",
          "Führung und Organisationsmanagement",
          "Verbindung von Ingenieurwesen und Wirtschaft",
        ],
        color: "blue",
      },
    ],
  },
  af: {
    title: "Huidige Projekte",
    subtitle: "Waaraan ek tans werk",
    projects: [
      {
        title: "Elektriese Ingenieur / Projekingenieur",
        company: "IKA Works",
        department: "Navorsing & Ontwikkeling",
        location: "Staufen, Duitsland",
        period: "September 2022 - Huidig",
        description:
          "Lei die ontwikkeling van ingebedde stelsels en innoverende produkoplossings in laboratorium- en analitiese tegnologie.",
        highlights: [
          "Ontwikkeling van ingebedde sagteware vir analitiese instrumente",
          "Projekbestuur vir N&O-inisiatiewe",
          "Mikrobeheerder-programmering en beheerstelsels",
          "Innovasie in laboratoriumtoerusting-tegnologie",
        ],
        color: "emerald",
      },
      {
        title: "Meestersstudent - Algemene Bestuur",
        company: "Steinbeis School of International Business and Entrepreneurship (SIBE)",
        department: "Algemene Bestuur Program",
        location: "Duitsland",
        period: "2025 - Huidig",
        description:
          "Volg gevorderde bestuursopleiding om tegniese kundigheid aan te vul met besigheidsinsig en leierskapsvaardighede.",
        highlights: [
          "Strategiese bestuur en besigheidsontwikkeling",
          "Internasionale besigheidspraktyke",
          "Leierskap en organisasiebestuur",
          "Verbinding van ingenieurswese en besigheid",
        ],
        color: "blue",
      },
    ],
  },
}

export function CurrentProjects() {
  const { language } = useLanguage()
  const t = translations[language]

  const getColorClasses = (color: string) => {
    if (color === "emerald") {
      return {
        border: "border-emerald-500/30 dark:border-emerald-400/40",
        bg: "bg-emerald-500/5 dark:bg-emerald-400/10",
        text: "text-emerald-600 dark:text-emerald-400",
        dot: "bg-emerald-500 dark:bg-emerald-400",
      }
    }
    return {
      border: "border-blue-500/30 dark:border-blue-400/40",
      bg: "bg-blue-500/5 dark:bg-blue-400/10",
      text: "text-blue-600 dark:text-blue-400",
      dot: "bg-blue-500 dark:bg-blue-400",
    }
  }

  return (
    <section id="current-projects" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-emerald-600 via-blue-600 to-amber-600 dark:from-emerald-400 dark:via-blue-400 dark:to-amber-400 bg-clip-text text-transparent">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
          {t.projects.map((project, index) => {
            const colors = getColorClasses(project.color)
            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-xl border ${colors.border} ${colors.bg} backdrop-blur-sm p-6 sm:p-8 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]`}
              >
                {/* PCB trace accent */}
                <div
                  className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-${project.color}-500/50 to-transparent`}
                />

                {/* Status indicator */}
                <div className="flex items-center gap-2 mb-4">
                  <div className={`w-2 h-2 rounded-full ${colors.dot} animate-pulse`} />
                  <span className={`text-xs sm:text-sm font-medium ${colors.text}`}>Active</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-foreground">{project.title}</h3>

                <div className="space-y-1 mb-4">
                  <p className={`text-base sm:text-lg font-semibold ${colors.text}`}>{project.company}</p>
                  <p className="text-sm text-muted-foreground">{project.department}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {project.location} • {project.period}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-foreground/80 mb-4 sm:mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-2">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2 sm:gap-3">
                      <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${colors.dot} flex-shrink-0`} />
                      <p className="text-xs sm:text-sm text-foreground/70">{highlight}</p>
                    </div>
                  ))}
                </div>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-white/5 dark:to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
