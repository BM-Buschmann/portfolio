"use client"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { CurrentProjects } from "@/components/current-projects"
import { Experience } from "@/components/experience"
import { Education } from "@/components/education"
import { Skills } from "@/components/skills"
import { Contact } from "@/components/contact"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageSwitcher } from "@/components/language-switcher"
import { PCBBackground } from "@/components/pcb-background"
import { ScrollPCBTrace } from "@/components/scroll-pcb-trace"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6">
          <a href="#" className="text-lg sm:text-xl font-bold font-mono">
            BM
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-sm font-medium transition-colors hover:text-primary">
              About
            </a>
            <a href="#projects" className="text-sm font-medium transition-colors hover:text-primary">
              Projects
            </a>
            <a href="#experience" className="text-sm font-medium transition-colors hover:text-primary">
              Experience
            </a>
            <a href="#skills" className="text-sm font-medium transition-colors hover:text-primary">
              Skills
            </a>
            <a href="#contact" className="text-sm font-medium transition-colors hover:text-primary">
              Contact
            </a>
          </nav>

          {/* Theme Toggle and Language Switcher */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* PCB Animation Column - Only visible on tablet and desktop */}
        <aside className="hidden md:block md:w-32 lg:w-40 xl:w-48 flex-shrink-0 relative">
          <ScrollPCBTrace />
        </aside>

        {/* Main Content Column */}
        <main className="flex-1 relative min-h-screen bg-background text-foreground overflow-x-hidden">
          <PCBBackground />
          <Hero />
          <About />
          <CurrentProjects />
          <Experience />
          <Education />
          <Skills />
          <Contact />
        </main>
      </div>
    </div>
  )
}
