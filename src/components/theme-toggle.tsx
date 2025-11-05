"use client"

import { useTheme } from "@/lib/theme-provider"
import { useEffect, useState } from "react"

const SunIcon = () => (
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
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
)

const MoonIcon = () => (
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
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
)

const MonitorIcon = () => (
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
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <line x1="8" x2="16" y1="21" y2="21" />
    <line x1="12" x2="12" y1="17" y2="21" />
  </svg>
)

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="w-9 h-9 sm:w-10 sm:h-10" />
  }

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  return (
    <button
      onClick={toggleTheme}
      className="group relative overflow-hidden
                 w-9 h-9 sm:w-10 sm:h-10
                 rounded-lg
                 bg-gradient-to-br from-emerald-500/10 via-blue-500/10 to-amber-500/10
                 dark:from-emerald-400/20 dark:via-blue-400/20 dark:to-amber-400/20
                 border border-emerald-500/20 dark:border-emerald-400/30
                 backdrop-blur-md
                 hover:scale-105 active:scale-95
                 transition-all duration-300 ease-out
                 shadow-lg shadow-emerald-500/10 dark:shadow-emerald-400/20
                 hover:shadow-xl hover:shadow-emerald-500/20 dark:hover:shadow-emerald-400/30"
      aria-label="Toggle theme"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-blue-500/0 to-amber-500/0 
                      group-hover:from-emerald-500/20 group-hover:via-blue-500/20 group-hover:to-amber-500/20
                      dark:group-hover:from-emerald-400/30 dark:group-hover:via-blue-400/30 dark:group-hover:to-amber-400/30
                      transition-all duration-500"
      />

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
      <div className="absolute bottom-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-blue-500/50 to-transparent" />

      <div
        className="relative w-full h-full flex items-center justify-center text-amber-600 dark:text-blue-400 
                      transition-all duration-300 group-hover:rotate-180"
      >
        {theme === "light" ? <SunIcon /> : <MoonIcon />}
      </div>
    </button>
  )
}
