'use client'

import { useEffect, useRef, useCallback } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  alpha: number
  targetX?: number
  targetY?: number
  imploding?: boolean
  trail: { x: number; y: number }[]
}

export interface ZeroGravityParticlesProps {
  isActive: boolean
  mouseX: number
  mouseY: number
  onImplodeComplete?: () => void
  containerRef: React.RefObject<HTMLDivElement | null>
  implode: boolean
  implodeX?: number
  implodeY?: number
  /** Custom particle colors */
  colors?: string[]
}

const DEFAULT_COLORS = ['#8B5CF6', '#FFFFFF', '#EF4444', '#EAB308', '#06B6D4', '#F97316']
const PARTICLE_COUNT = 40
const SPAWN_RADIUS = 300
const FLOAT_SPEED = 0.3
const IMPLODE_ACCELERATION = 0.12
const TRAIL_LENGTH = 12

export function ZeroGravityParticles({
  isActive,
  mouseX,
  mouseY,
  onImplodeComplete,
  containerRef,
  implode,
  implodeX,
  implodeY,
  colors = DEFAULT_COLORS,
}: ZeroGravityParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number>(0)
  const lastMouseRef = useRef({ x: mouseX, y: mouseY })
  const implodingRef = useRef(false)
  const implodeTargetRef = useRef({ x: 0, y: 0 })

  // Generate a new particle around the mouse
  const createParticle = useCallback((centerX: number, centerY: number): Particle => {
    const angle = Math.random() * Math.PI * 2
    const distance = Math.random() * SPAWN_RADIUS + 30
    const size = Math.random() * 1.5 + 0.4
    // Smaller particles move faster, larger ones slower
    const speedFactor = 2 / size
    return {
      x: centerX + Math.cos(angle) * distance,
      y: centerY + Math.sin(angle) * distance,
      vx: (Math.random() - 0.5) * FLOAT_SPEED * speedFactor,
      vy: (Math.random() - 0.5) * FLOAT_SPEED * speedFactor,
      size,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.5 + 0.5,
      imploding: false,
      trail: [],
    }
  }, [colors])

  // Animation loop
  const animate = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) {
      return
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const particles = particlesRef.current
    let allImploded = true

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]

      if (implodingRef.current && !p.imploding) {
        p.imploding = true
        p.targetX = implodeTargetRef.current.x
        p.targetY = implodeTargetRef.current.y
      }

      if (p.imploding && p.targetX !== undefined && p.targetY !== undefined) {
        // Store position in trail before moving
        p.trail.push({ x: p.x, y: p.y })
        if (p.trail.length > TRAIL_LENGTH) {
          p.trail.shift()
        }

        // Hypercurve implode effect
        const dx = p.targetX - p.x
        const dy = p.targetY - p.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 3) {
          // Particle reached center, remove it
          particles.splice(i, 1)
          continue
        }

        // Accelerate toward target (graceful, ~700ms more)
        const speed = Math.max(distance * IMPLODE_ACCELERATION, 1.5)
        p.vx = (dx / distance) * speed
        p.vy = (dy / distance) * speed

        // Shrink and fade gradually as approaching
        p.size *= 0.985
        p.alpha = Math.min(p.alpha, distance / 60)

        allImploded = false
      } else {
        // Floating behavior - slow brownian motion (smaller = faster)
        const speedFactor = 2 / p.size
        p.vx += (Math.random() - 0.5) * 0.1 * speedFactor
        p.vy += (Math.random() - 0.5) * 0.1 * speedFactor

        // Damping
        p.vx *= 0.98
        p.vy *= 0.98

        // Gentle drift toward mouse
        const dx = lastMouseRef.current.x - p.x
        const dy = lastMouseRef.current.y - p.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance > SPAWN_RADIUS) {
          p.vx += (dx / distance) * 0.05
          p.vy += (dy / distance) * 0.05
        }

        // Pulsing alpha for twinkling effect
        p.alpha += (Math.random() - 0.5) * 0.05
        p.alpha = Math.max(0.3, Math.min(0.9, p.alpha))

        allImploded = false
      }

      // Update position
      p.x += p.vx
      p.y += p.vy

      // Draw trail as a fading ray when imploding
      if (p.imploding && p.trail.length > 1) {
        ctx.save()
        ctx.lineCap = 'round'

        // Draw gradient line from oldest trail point to particle
        const gradient = ctx.createLinearGradient(
          p.trail[0].x, p.trail[0].y,
          p.x, p.y
        )
        gradient.addColorStop(0, 'rgba(0,0,0,0)')
        gradient.addColorStop(0.3, p.color + '40')
        gradient.addColorStop(1, p.color)

        ctx.strokeStyle = gradient
        ctx.lineWidth = Math.max(p.size * 2, 1.5)
        ctx.globalAlpha = p.alpha * 0.9

        ctx.beginPath()
        ctx.moveTo(p.trail[0].x, p.trail[0].y)

        // Smooth curve through trail points
        for (let t = 1; t < p.trail.length; t++) {
          const prev = p.trail[t - 1]
          const curr = p.trail[t]
          const midX = (prev.x + curr.x) / 2
          const midY = (prev.y + curr.y) / 2
          ctx.quadraticCurveTo(prev.x, prev.y, midX, midY)
        }
        ctx.lineTo(p.x, p.y)
        ctx.stroke()
        ctx.restore()
      }

      // Draw particle with glow using radial gradient
      const glowRadius = p.size * 4

      // Glow layer with gradient fade
      ctx.save()
      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius)
      glow.addColorStop(0, p.color)
      glow.addColorStop(0.3, p.color)
      glow.addColorStop(1, 'rgba(0,0,0,0)')

      ctx.globalAlpha = p.alpha * 0.5
      ctx.beginPath()
      ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2)
      ctx.fillStyle = glow
      ctx.fill()
      ctx.restore()

      // Draw solid core
      ctx.save()
      ctx.globalAlpha = p.alpha
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * 1.5, 0, Math.PI * 2)
      ctx.fillStyle = p.color
      ctx.fill()
      ctx.restore()
    }

    // Check if implode is complete
    if (implodingRef.current && allImploded && particles.length === 0) {
      implodingRef.current = false
      onImplodeComplete?.()
      return
    }

    // Spawn new particles while dragging
    if (isActive && !implodingRef.current && particles.length < PARTICLE_COUNT) {
      if (Math.random() < 0.3) {
        particles.push(createParticle(lastMouseRef.current.x, lastMouseRef.current.y))
      }
    }

    animationRef.current = requestAnimationFrame(animate)
  }, [isActive, createParticle, onImplodeComplete])

  // Update mouse position
  useEffect(() => {
    lastMouseRef.current = { x: mouseX, y: mouseY }
  }, [mouseX, mouseY])

  // Handle implode trigger
  useEffect(() => {
    if (implode && !implodingRef.current && particlesRef.current.length > 0) {
      // Use provided implode coordinates (mouse release point)
      if (implodeX !== undefined && implodeY !== undefined) {
        implodeTargetRef.current = {
          x: implodeX,
          y: implodeY,
        }
      } else {
        // Fallback to center
        const container = containerRef.current
        if (container) {
          const rect = container.getBoundingClientRect()
          implodeTargetRef.current = {
            x: rect.width / 2,
            y: rect.height / 2,
          }
        }
      }
      implodingRef.current = true
    }
  }, [implode, containerRef, implodeX, implodeY])

  // Setup canvas and animation
  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current

    if (!canvas || !container) return

    const updateSize = () => {
      const rect = container.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height
    }

    updateSize()
    window.addEventListener('resize', updateSize)

    if (isActive || implodingRef.current) {
      animationRef.current = requestAnimationFrame(animate)
    }

    return () => {
      window.removeEventListener('resize', updateSize)
      cancelAnimationFrame(animationRef.current)
    }
  }, [isActive, animate, containerRef])

  // Clear particles when deactivated (not imploding)
  useEffect(() => {
    if (!isActive && !implode) {
      particlesRef.current = []
    }
  }, [isActive, implode])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 30,
      }}
    />
  )
}
