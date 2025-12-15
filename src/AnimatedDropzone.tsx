'use client'

import { useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Upload, Download } from 'lucide-react'
import { cn } from './utils'
import { ShineBorder } from './ShineBorder'
import { ZeroGravityParticles } from './ZeroGravityParticles'

export interface AnimatedDropzoneProps {
  onFilesAdded: (files: File[]) => void
  accept?: string
  multiple?: boolean
  disabled?: boolean
  className?: string
  children?: React.ReactNode
  idleText?: string
  activeText?: string
  subtitle?: string
  /** @deprecated Use zeroGravityEffect instead */
  confettiEnabled?: boolean
  /** Enable zero gravity floating particles effect (default: true) */
  zeroGravityEffect?: boolean
  glowPointsCount?: number
  starsCount?: number
}

const GLOW_COLORS = [
  'rgba(139, 92, 246, 0.5)',
  'rgba(239, 68, 68, 0.4)',
  'rgba(6, 182, 212, 0.4)',
]

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

function round2(n: number) {
  return Math.round(n * 100) / 100
}

function generateGlowPoints(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    color: GLOW_COLORS[i % GLOW_COLORS.length],
    size: round2(28 + (seededRandom(i * 100 + 1) * 12)),
    delay: round2(i * 1.2),
  }))
}

function generateStars(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const rand1 = seededRandom(i * 100 + 10)
    const rand2 = seededRandom(i * 100 + 20)
    const rand3 = seededRandom(i * 100 + 30)
    const rand4 = seededRandom(i * 100 + 40)
    const rand5 = seededRandom(i * 100 + 50)
    return {
      id: i,
      x: round2(rand1 * 100),
      y: round2(rand2 * 100),
      size: rand3 < 0.7 ? 1 : rand3 < 0.9 ? 1.5 : 2,
      delay: round2(rand4 * 8),
      duration: round2(3 + rand5 * 4),
    }
  })
}

function generateGlowPositions(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    x: round2(seededRandom(i * 100 + 60) * 80 - 10),
    y: round2(seededRandom(i * 100 + 70) * 80 - 10),
  }))
}

export function AnimatedDropzone({
  onFilesAdded,
  accept = 'image/*',
  multiple = true,
  disabled = false,
  className,
  children,
  idleText = 'Drop files here or click to upload',
  activeText = 'Drop to upload!',
  subtitle,
  confettiEnabled = false,
  zeroGravityEffect = true,
  glowPointsCount = 5,
  starsCount = 60,
}: AnimatedDropzoneProps) {
  const [isDraggingOver, setIsDraggingOver] = useState(false)
  const [glowPositions, setGlowPositions] = useState(() => generateGlowPositions(glowPointsCount))
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [dropPosition, setDropPosition] = useState({ x: 0, y: 0 })
  const [isImploding, setIsImploding] = useState(false)
  const [showParticles, setShowParticles] = useState(false)
  const pendingFilesRef = useRef<File[]>([])

  const fileInputRef = useRef<HTMLInputElement>(null)
  const dropzoneRef = useRef<HTMLDivElement>(null)
  const dragCounterRef = useRef(0)

  const glowPoints = generateGlowPoints(glowPointsCount)
  const stars = generateStars(starsCount)

  const randomizeGlowPosition = useCallback((index: number) => {
    setGlowPositions(prev => {
      const newPositions = [...prev]
      newPositions[index] = {
        x: Math.random() * 80 - 10,
        y: Math.random() * 80 - 10,
      }
      return newPositions
    })
  }, [])

  const triggerDropConfetti = useCallback(() => {
    if (!confettiEnabled) return
    const dropzone = dropzoneRef.current
    if (!dropzone) return

    const rect = dropzone.getBoundingClientRect()
    const x = (rect.left + rect.width / 2) / window.innerWidth
    const y = (rect.top + rect.height / 2) / window.innerHeight

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { x, y },
      colors: ['#8B5CF6', '#FFFFFF', '#EF4444', '#EAB308', '#06B6D4'],
      ticks: 60,
      gravity: 1.2,
      decay: 0.94,
      startVelocity: 25,
      shapes: ['circle', 'square'],
      scalar: 0.8,
    })

    setTimeout(() => {
      confetti({
        particleCount: 40,
        spread: 100,
        origin: { x, y },
        colors: ['#8B5CF6', '#FFFFFF', '#EF4444', '#EAB308', '#06B6D4'],
        ticks: 50,
        gravity: 1,
        decay: 0.92,
        startVelocity: 20,
        shapes: ['star'],
        scalar: 0.6,
      })
    }, 100)
  }, [confettiEnabled])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    // Track mouse position relative to dropzone
    const rect = dropzoneRef.current?.getBoundingClientRect()
    if (rect) {
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }
  }, [])

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    dragCounterRef.current++
    console.log('[Dropzone] dragenter, zeroGravityEffect:', zeroGravityEffect)
    setIsDraggingOver(true)
    if (zeroGravityEffect) {
      setShowParticles(true)
      // Initial mouse position
      const rect = dropzoneRef.current?.getBoundingClientRect()
      if (rect) {
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        })
      }
    }
  }, [zeroGravityEffect])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    dragCounterRef.current--
    if (dragCounterRef.current === 0) {
      setIsDraggingOver(false)
      setShowParticles(false)
    }
  }, [])

  const handleImplodeComplete = useCallback(() => {
    setIsImploding(false)
    setShowParticles(false)
    // Process pending files after implode animation
    if (pendingFilesRef.current.length > 0) {
      onFilesAdded(pendingFilesRef.current)
      pendingFilesRef.current = []
    }
  }, [onFilesAdded])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDraggingOver(false)
    dragCounterRef.current = 0

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files)

      if (zeroGravityEffect && showParticles) {
        // Save drop position (where mouse was released)
        const rect = dropzoneRef.current?.getBoundingClientRect()
        if (rect) {
          setDropPosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
          })
        }
        // Store files and trigger implode - will call onFilesAdded after animation
        pendingFilesRef.current = files
        setIsImploding(true)
      } else {
        // Fallback to old confetti behavior
        triggerDropConfetti()
        onFilesAdded(files)
      }
    }
  }, [onFilesAdded, triggerDropConfetti, zeroGravityEffect, showParticles])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesAdded(Array.from(e.target.files))
      e.target.value = ''
    }
  }, [onFilesAdded])

  const handleClick = useCallback(() => {
    if (!disabled) {
      fileInputRef.current?.click()
    }
  }, [disabled])

  return (
    <div
      ref={dropzoneRef}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      className={cn('relative rounded-lg text-center', className)}
      style={{
        padding: '2rem',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transform: isDraggingOver ? 'scale(1.02)' : 'scale(1)',
        opacity: disabled ? 0.5 : 1,
        transition: 'transform 0.5s ease-out, opacity 0.5s ease-out',
      }}
    >
      {/* Glow container - hidden when not dragging */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          overflow: 'hidden',
          opacity: isDraggingOver ? 1 : 0,
          transition: 'opacity 0.5s ease-out',
          pointerEvents: 'none',
        }}
      >
        {glowPoints.map((point, index) => (
          <div
            key={point.id}
            style={{
              position: 'absolute',
              borderRadius: '9999px',
              backgroundColor: point.color,
              left: `${glowPositions[index]?.x ?? 0}%`,
              top: `${glowPositions[index]?.y ?? 0}%`,
              width: `${point.size * 4}px`,
              height: `${point.size * 4}px`,
              filter: 'blur(50px)',
              opacity: isDraggingOver ? undefined : 0,
              transition: 'opacity 0.5s ease-out',
              animationName: isDraggingOver ? 'pulseGlow' : 'none',
              animationDuration: '6s',
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationDelay: `${point.delay}s`,
              animationFillMode: 'both',
            }}
            onAnimationIteration={() => randomizeGlowPosition(index)}
          />
        ))}

        {stars.map(star => (
          <div
            key={star.id}
            style={{
              position: 'absolute',
              borderRadius: '9999px',
              backgroundColor: 'white',
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              opacity: isDraggingOver ? undefined : 0,
              transition: 'opacity 0.5s ease-out',
              animationName: isDraggingOver ? 'twinkle' : 'none',
              animationDuration: `${star.duration}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationDelay: `${star.delay}s`,
              animationFillMode: 'both',
            }}
          />
        ))}
      </div>

      {/* Shine border */}
      <AnimatePresence>
        {isDraggingOver && (
          <motion.div
            key="shine-border"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            <ShineBorder
              shineColor={['#8B5CF6', '#F97316', '#06B6D4']}
              borderWidth={1}
              duration={8}
              className="rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Default border */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          border: '2px dashed',
          borderColor: isDraggingOver ? 'transparent' : '#9ca3af',
          opacity: isDraggingOver ? 0 : 1,
          transition: 'all 0.5s ease-out',
          pointerEvents: 'none',
        }}
      />

      {/* Zero Gravity Particles */}
      {console.log('[Dropzone] Render particles?', { zeroGravityEffect, showParticles, isDraggingOver })}
      {zeroGravityEffect && showParticles && (
        <ZeroGravityParticles
          isActive={isDraggingOver}
          mouseX={mousePosition.x}
          mouseY={mousePosition.y}
          implode={isImploding}
          implodeX={dropPosition.x}
          implodeY={dropPosition.y}
          onImplodeComplete={handleImplodeComplete}
          containerRef={dropzoneRef}
        />
      )}

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 20 }}>
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileInput}
          style={{ display: 'none' }}
          disabled={disabled}
        />

        {children || (
          <>
            <div style={{ position: 'relative', width: 40, height: 40, margin: '0 auto 12px' }}>
              <AnimatePresence mode="wait">
                {isDraggingOver ? (
                  <motion.div
                    key="download"
                    initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -3, 0] }}
                    exit={{ opacity: 0, scale: 0.5, rotate: 180 }}
                    transition={{
                      duration: 0.4,
                      ease: 'easeOut',
                      y: { duration: 1, repeat: Infinity, ease: 'easeInOut' }
                    }}
                    style={{ position: 'absolute', inset: 0 }}
                  >
                    <Download style={{ width: 40, height: 40, color: '#8B5CF6' }} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="upload"
                    initial={{ opacity: 0, scale: 0.5, rotate: 180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.5, rotate: -180 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    style={{ position: 'absolute', inset: 0 }}
                  >
                    <Upload style={{ width: 40, height: 40, color: '#9ca3af' }} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <p style={{
              fontSize: '0.875rem',
              fontWeight: 500,
              color: isDraggingOver ? '#8B5CF6' : '#6b7280',
              transition: 'color 0.3s',
            }}>
              {isDraggingOver ? activeText : idleText}
            </p>
            {subtitle && (
              <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '4px' }}>
                {subtitle}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  )
}
