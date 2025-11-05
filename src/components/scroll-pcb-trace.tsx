"use client"

import { useEffect, useState, useRef } from "react"

interface PCBNode {
  id: string
  x: number
  y: number
  type: "via" | "resistor" | "capacitor" | "ic"
  scrollThreshold: number
  connections: string[]
}

interface PCBTrace {
  id: string
  fromNode: string
  toNode: string
  segments: TraceSegment[]
  scrollStart: number
  scrollEnd: number
}

interface TraceSegment {
  type: "horizontal" | "vertical" | "corner"
  x1: number
  y1: number
  x2: number
  y2: number
}

export function ScrollPCBTrace() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [nodes, setNodes] = useState<PCBNode[]>([])
  const [traces, setTraces] = useState<PCBTrace[]>([])
  const [patternSeed, setPatternSeed] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const lastScrollDirection = useRef<"down" | "up">("down")
  const lastScrollY = useRef(0)

  const traceColor = "rgb(34, 197, 94)"

  useEffect(() => {
    const newNodes: PCBNode[] = []
    const newTraces: PCBTrace[] = []

    const nodeCount = 8
    const columnWidth = 100
    const padding = 20

    for (let i = 0; i < nodeCount; i++) {
      const scrollThreshold = (i / nodeCount) * 100
      const y = (i / (nodeCount - 1)) * 80 + 10

      const x = padding + Math.random() * (columnWidth - padding * 2)
      const types: PCBNode["type"][] = ["via", "resistor", "capacitor", "ic"]
      const type = types[Math.floor(Math.random() * types.length)]

      const nodeId = `node-${i}`
      newNodes.push({
        id: nodeId,
        x,
        y,
        type,
        scrollThreshold,
        connections: [],
      })
    }

    for (let i = 0; i < newNodes.length - 1; i++) {
      const fromNode = newNodes[i]
      const toNode = newNodes[i + 1]

      const segments = generateTraceSegments(fromNode, toNode)

      newTraces.push({
        id: `trace-${fromNode.id}-${toNode.id}`,
        fromNode: fromNode.id,
        toNode: toNode.id,
        segments,
        scrollStart: fromNode.scrollThreshold,
        scrollEnd: toNode.scrollThreshold,
      })

      fromNode.connections.push(toNode.id)
    }

    setNodes(newNodes)
    setTraces(newTraces)
  }, [patternSeed])

  function generateTraceSegments(from: PCBNode, to: PCBNode): TraceSegment[] {
    const segments: TraceSegment[] = []
    const dx = to.x - from.x
    const dy = to.y - from.y

    const routingStyle = Math.random()

    if (routingStyle < 0.33) {
      const midY = from.y + dy / 2
      segments.push({ type: "vertical", x1: from.x, y1: from.y, x2: from.x, y2: midY })
      segments.push({ type: "corner", x1: from.x, y1: midY, x2: from.x, y2: midY })
      segments.push({ type: "horizontal", x1: from.x, y1: midY, x2: to.x, y2: midY })
      segments.push({ type: "corner", x1: to.x, y1: midY, x2: to.x, y2: midY })
      segments.push({ type: "vertical", x1: to.x, y1: midY, x2: to.x, y2: to.y })
    } else if (routingStyle < 0.66) {
      const midX = from.x + dx / 2
      segments.push({ type: "horizontal", x1: from.x, y1: from.y, x2: midX, y2: from.y })
      segments.push({ type: "corner", x1: midX, y1: from.y, x2: midX, y2: from.y })
      segments.push({ type: "vertical", x1: midX, y1: from.y, x2: midX, y2: to.y })
      segments.push({ type: "corner", x1: midX, y1: to.y, x2: midX, y2: to.y })
      segments.push({ type: "horizontal", x1: midX, y1: to.y, x2: to.x, y2: to.y })
    } else {
      const midX1 = from.x + dx * 0.3
      const midY1 = from.y + dy * 0.5
      const midX2 = from.x + dx * 0.7

      segments.push({ type: "horizontal", x1: from.x, y1: from.y, x2: midX1, y2: from.y })
      segments.push({ type: "corner", x1: midX1, y1: from.y, x2: midX1, y2: from.y })
      segments.push({ type: "vertical", x1: midX1, y1: from.y, x2: midX1, y2: midY1 })
      segments.push({ type: "corner", x1: midX1, y1: midY1, x2: midX1, y2: midY1 })
      segments.push({ type: "horizontal", x1: midX1, y1: midY1, x2: midX2, y2: midY1 })
      segments.push({ type: "corner", x1: midX2, y1: midY1, x2: midX2, y2: midY1 })
      segments.push({ type: "vertical", x1: midX2, y1: midY1, x2: midX2, y2: to.y })
      segments.push({ type: "corner", x1: midX2, y1: to.y, x2: midX2, y2: to.y })
      segments.push({ type: "horizontal", x1: midX2, y1: to.y, x2: to.x, y2: to.y })
    }

    return segments
  }

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0

      const direction = scrollY > lastScrollY.current ? "down" : "up"

      if (progress < 5 && lastScrollDirection.current === "down" && direction === "up") {
        setPatternSeed((prev) => prev + 1)
      }

      lastScrollDirection.current = direction
      lastScrollY.current = scrollY
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const renderComponent = (node: PCBNode, visible: boolean) => {
    const opacity = visible ? 1 : 0

    switch (node.type) {
      case "ic":
        return (
          <g key={node.id} opacity={opacity} style={{ transition: "opacity 0.3s" }}>
            <rect
              x={node.x - 3}
              y={node.y - 3}
              width="6"
              height="6"
              fill="none"
              stroke={traceColor}
              strokeWidth="0.5"
              rx="0.5"
            />
            <circle cx={node.x - 2} cy={node.y - 2} r="0.3" fill={traceColor} />
            <circle cx={node.x + 2} cy={node.y - 2} r="0.3" fill={traceColor} />
            <circle cx={node.x - 2} cy={node.y + 2} r="0.3" fill={traceColor} />
            <circle cx={node.x + 2} cy={node.y + 2} r="0.3" fill={traceColor} />
          </g>
        )
      case "resistor":
        return (
          <g key={node.id} opacity={opacity} style={{ transition: "opacity 0.3s" }}>
            <rect
              x={node.x - 3}
              y={node.y - 1}
              width="6"
              height="2"
              fill="none"
              stroke={traceColor}
              strokeWidth="0.4"
            />
          </g>
        )
      case "capacitor":
        return (
          <g key={node.id} opacity={opacity} style={{ transition: "opacity 0.3s" }}>
            <line
              x1={node.x - 1}
              y1={node.y - 2}
              x2={node.x - 1}
              y2={node.y + 2}
              stroke={traceColor}
              strokeWidth="0.5"
            />
            <line
              x1={node.x + 1}
              y1={node.y - 2}
              x2={node.x + 1}
              y2={node.y + 2}
              stroke={traceColor}
              strokeWidth="0.5"
            />
          </g>
        )
      case "via":
      default:
        return (
          <g key={node.id} opacity={opacity} style={{ transition: "opacity 0.3s" }}>
            <circle cx={node.x} cy={node.y} r="1.2" fill="none" stroke={traceColor} strokeWidth="0.5" />
            <circle cx={node.x} cy={node.y} r="0.5" fill={traceColor} />
          </g>
        )
    }
  }

  return (
    <div ref={containerRef} className="sticky top-0 h-screen w-full">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <g>
          {traces.map((trace) => {
            const traceProgress = Math.max(
              0,
              Math.min(1, (scrollProgress - trace.scrollStart) / (trace.scrollEnd - trace.scrollStart)),
            )

            if (traceProgress <= 0) return null

            return (
              <g key={trace.id}>
                {trace.segments.map((segment, idx) => {
                  const segmentProgress = Math.max(0, Math.min(1, traceProgress * trace.segments.length - idx))

                  if (segment.type === "corner") {
                    return (
                      <circle
                        key={`${trace.id}-corner-${idx}`}
                        cx={segment.x1}
                        cy={segment.y1}
                        r="0.8"
                        fill="none"
                        stroke={traceColor}
                        strokeWidth="0.3"
                        opacity={segmentProgress}
                      />
                    )
                  }

                  const length = Math.sqrt(Math.pow(segment.x2 - segment.x1, 2) + Math.pow(segment.y2 - segment.y1, 2))
                  const currentLength = length * segmentProgress

                  const angle = Math.atan2(segment.y2 - segment.y1, segment.x2 - segment.x1)
                  const endX = segment.x1 + Math.cos(angle) * currentLength
                  const endY = segment.y1 + Math.sin(angle) * currentLength

                  return (
                    <line
                      key={`${trace.id}-seg-${idx}`}
                      x1={segment.x1}
                      y1={segment.y1}
                      x2={endX}
                      y2={endY}
                      stroke={traceColor}
                      strokeWidth="0.4"
                      strokeLinecap="round"
                      opacity={0.8}
                    />
                  )
                })}
              </g>
            )
          })}

          {nodes.map((node) => {
            const visible = scrollProgress >= node.scrollThreshold
            return renderComponent(node, visible)
          })}
        </g>
      </svg>
    </div>
  )
}
