"use client"

export function PCBBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="pcb-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1" fill="currentColor" className="text-emerald-500" opacity="0.3" />
          </pattern>
          <linearGradient id="trace-gradient-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="trace-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="trace-gradient-3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="100%" height="100%" fill="url(#pcb-grid)" />

        {/* Animated PCB traces */}
        <g className="animate-[spin_60s_linear_infinite]" style={{ transformOrigin: "50% 50%" }}>
          <path
            d="M 10 50 Q 30 30, 50 50 T 90 50"
            stroke="url(#trace-gradient-1)"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
          />
          <path
            d="M 20 20 Q 40 40, 60 20 T 100 20"
            stroke="url(#trace-gradient-2)"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
          />
          <path
            d="M 30 80 Q 50 60, 70 80 T 110 80"
            stroke="url(#trace-gradient-3)"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
          />
          <path
            d="M 80 10 L 80 40 L 60 40 L 60 70"
            stroke="url(#trace-gradient-1)"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
          />
          <path
            d="M 15 70 L 35 70 L 35 90 L 55 90"
            stroke="url(#trace-gradient-2)"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
          />
        </g>

        {/* PCB vias (connection points) */}
        <g>
          <circle cx="20%" cy="30%" r="3" fill="#f59e0b" opacity="0.6">
            <animate attributeName="r" values="3;4;3" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="40%" cy="60%" r="3" fill="#10b981" opacity="0.6">
            <animate attributeName="r" values="3;4;3" dur="2.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="60%" cy="40%" r="3" fill="#3b82f6" opacity="0.6">
            <animate attributeName="r" values="3;4;3" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="80%" cy="70%" r="3" fill="#f59e0b" opacity="0.6">
            <animate attributeName="r" values="3;4;3" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="30%" cy="80%" r="3" fill="#10b981" opacity="0.6">
            <animate attributeName="r" values="3;4;3" dur="2.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="70%" cy="20%" r="3" fill="#3b82f6" opacity="0.6">
            <animate attributeName="r" values="3;4;3" dur="2.4s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>
    </div>
  )
}
