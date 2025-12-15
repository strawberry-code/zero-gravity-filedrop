'use client'

import { useState, useCallback, useRef, forwardRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, Download } from 'lucide-react'
import { cn } from './utils'
import { ShineBorder } from './ShineBorder'
import { ZeroGravityParticles } from './ZeroGravityParticles'

export type DropzoneErrorCode = 'TOO_MANY_FILES' | 'FILE_TOO_LARGE' | 'INVALID_TYPE'

export interface DropzoneError {
  code: DropzoneErrorCode
  message: string
  file?: File
}

export interface AnimatedDropzoneProps {
  /** Callback when valid files are added */
  onFilesAdded: (files: File[]) => void
  /** File types to accept (default: 'image/*') */
  accept?: string
  /** Allow multiple files (default: true) */
  multiple?: boolean
  /** Disable the dropzone */
  disabled?: boolean
  /** Additional CSS classes */
  className?: string
  /** Custom inline styles */
  style?: React.CSSProperties
  /** Custom content to render inside dropzone */
  children?: React.ReactNode
  /** Text shown when idle */
  idleText?: string
  /** Text shown when dragging over */
  activeText?: string
  /** Subtitle text */
  subtitle?: string
  /** Enable zero gravity floating particles effect (default: true) */
  zeroGravityEffect?: boolean
  /** Number of glow points (default: 5) */
  glowPointsCount?: number
  /** Number of stars (default: 60) */
  starsCount?: number

  // Color customization
  /** Accent color for active state (default: '#8B5CF6') */
  accentColor?: string
  /** Border color for idle state (default: '#9ca3af') */
  borderColor?: string
  /** Text color for idle state (default: '#6b7280') */
  textColor?: string
  /** Particle colors array */
  particleColors?: string[]

  // Callbacks
  /** Called when drag enters the dropzone */
  onDragStart?: () => void
  /** Called when drag leaves or drop occurs */
  onDragEnd?: () => void
  /** Called when validation error occurs */
  onError?: (error: DropzoneError) => void

  // Validation
  /** Maximum number of files allowed */
  maxFiles?: number
  /** Maximum file size in bytes */
  maxSize?: number

  // Accessibility
  /** Aria label for the dropzone */
  'aria-label'?: string
  /** Aria describedby for the dropzone */
  'aria-describedby'?: string
}

const DEFAULT_GLOW_COLORS = [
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

function generateGlowPoints(count: number, accentColor: string) {
  // Generate glow colors based on accent color
  const glowColors = [
    accentColor + '80', // 50% opacity
    'rgba(239, 68, 68, 0.4)',
    'rgba(6, 182, 212, 0.4)',
  ]

  return Array.from({ length: count }, (_, i) => ({
    id: i,
    color: glowColors[i % glowColors.length],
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

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export const AnimatedDropzone = forwardRef<HTMLDivElement, AnimatedDropzoneProps>(({
  onFilesAdded,
  accept = 'image/*',
  multiple = true,
  disabled = false,
  className,
  style,
  children,
  idleText = 'Drop files here or click to upload',
  activeText = 'Drop to upload!',
  subtitle,
  zeroGravityEffect = true,
  glowPointsCount = 5,
  starsCount = 60,
  // Color customization
  accentColor = '#8B5CF6',
  borderColor = '#9ca3af',
  textColor = '#6b7280',
  particleColors,
  // Callbacks
  onDragStart,
  onDragEnd,
  onError,
  // Validation
  maxFiles,
  maxSize,
  // Accessibility
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
}, ref) => {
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

  const glowPoints = generateGlowPoints(glowPointsCount, accentColor)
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

  const validateFiles = useCallback((files: File[]): File[] => {
    let validFiles = [...files]

    // Check maxFiles
    if (maxFiles && validFiles.length > maxFiles) {
      onError?.({
        code: 'TOO_MANY_FILES',
        message: `Maximum ${maxFiles} file${maxFiles > 1 ? 's' : ''} allowed`,
      })
      validFiles = validFiles.slice(0, maxFiles)
    }

    // Check maxSize for each file
    if (maxSize) {
      validFiles = validFiles.filter(file => {
        if (file.size > maxSize) {
          onError?.({
            code: 'FILE_TOO_LARGE',
            message: `File "${file.name}" exceeds maximum size of ${formatBytes(maxSize)}`,
            file,
          })
          return false
        }
        return true
      })
    }

    return validFiles
  }, [maxFiles, maxSize, onError])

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

    if (dragCounterRef.current === 1) {
      setIsDraggingOver(true)
      onDragStart?.()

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
    }
  }, [zeroGravityEffect, onDragStart])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    dragCounterRef.current--

    if (dragCounterRef.current === 0) {
      setIsDraggingOver(false)
      setShowParticles(false)
      onDragEnd?.()
    }
  }, [onDragEnd])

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
    onDragEnd?.()

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = validateFiles(Array.from(e.dataTransfer.files))

      if (files.length === 0) return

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
        // Direct file handling when zero gravity is disabled
        onFilesAdded(files)
      }
    }
  }, [onFilesAdded, zeroGravityEffect, showParticles, validateFiles, onDragEnd])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = validateFiles(Array.from(e.target.files))
      if (files.length > 0) {
        onFilesAdded(files)
      }
      e.target.value = ''
    }
  }, [onFilesAdded, validateFiles])

  const handleClick = useCallback(() => {
    if (!disabled) {
      fileInputRef.current?.click()
    }
  }, [disabled])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
      e.preventDefault()
      fileInputRef.current?.click()
    }
  }, [disabled])

  // Merge refs
  const setRefs = useCallback((node: HTMLDivElement | null) => {
    dropzoneRef.current = node
    if (typeof ref === 'function') {
      ref(node)
    } else if (ref) {
      ref.current = node
    }
  }, [ref])

  return (
    <div
      ref={setRefs}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaLabel || 'File dropzone'}
      aria-describedby={ariaDescribedBy}
      aria-disabled={disabled}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn('relative rounded-lg text-center', className)}
      style={{
        padding: '2rem',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transform: isDraggingOver ? 'scale(1.02)' : 'scale(1)',
        opacity: disabled ? 0.5 : 1,
        transition: 'transform 0.5s ease-out, opacity 0.5s ease-out',
        ...style,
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
              shineColor={[accentColor, '#F97316', '#06B6D4']}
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
          borderColor: isDraggingOver ? 'transparent' : borderColor,
          opacity: isDraggingOver ? 0 : 1,
          transition: 'all 0.5s ease-out',
          pointerEvents: 'none',
        }}
      />

      {/* Zero Gravity Particles */}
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
          colors={particleColors}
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
          aria-hidden="true"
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
                    <Download style={{ width: 40, height: 40, color: accentColor }} />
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
                    <Upload style={{ width: 40, height: 40, color: borderColor }} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <p style={{
              fontSize: '0.875rem',
              fontWeight: 500,
              color: isDraggingOver ? accentColor : textColor,
              transition: 'color 0.3s',
            }}>
              {isDraggingOver ? activeText : idleText}
            </p>
            {subtitle && (
              <p style={{ fontSize: '0.75rem', color: borderColor, marginTop: '4px' }}>
                {subtitle}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  )
})

AnimatedDropzone.displayName = 'AnimatedDropzone'
