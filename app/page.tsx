'use client'

import { useState, useRef, useCallback } from 'react'
import dynamic from 'next/dynamic'
import OptionsPanel from '@/components/OptionsPanel'
import styles from './page.module.css'

// Disable SSR for the canvas wheel (needs browser APIs)
const RouletteWheel = dynamic(() => import('@/components/RouletteWheel'), { ssr: false })

const DEFAULT_SEGMENTS = ['Option 1', 'Option 2', 'Option 3']

export default function Home() {
  const [segments, setSegments] = useState<string[]>(DEFAULT_SEGMENTS)
  const [angle, setAngle] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)

  const angleRef = useRef(0)
  const animRef = useRef<number>(0)

  const spin = useCallback(() => {
    if (spinning || segments.length < 2) return
    setShowResult(false)
    setResult(null)
    setSpinning(true)

    const totalSpins = (8 + Math.random() * 8) * Math.PI * 2
    const duration = 3500 + Math.random() * 1500
    const start = performance.now()
    const startAngle = angleRef.current

    const animate = (now: number) => {
      const elapsed = now - start
      const t = Math.min(elapsed / duration, 1)
      // Ease out quart
      const ease = 1 - Math.pow(1 - t, 4)
      angleRef.current = startAngle + totalSpins * ease
      setAngle(angleRef.current)

      if (t < 1) {
        animRef.current = requestAnimationFrame(animate)
      } else {
        setSpinning(false)
        const arc = (Math.PI * 2) / segments.length
        const normalized =
          (((-angleRef.current + Math.PI / 2) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)
        const idx = Math.floor(normalized / arc) % segments.length
        setResult(segments[idx])
        setShowResult(true)
      }
    }

    animRef.current = requestAnimationFrame(animate)
  }, [spinning, segments])

  const handleAdd = (val: string) => {
    setSegments(prev => [...prev, val])
    setShowResult(false)
  }

  const handleRemove = (i: number) => {
    setSegments(prev => prev.filter((_, idx) => idx !== i))
    setShowResult(false)
  }

  const handleEdit = (i: number, val: string) => {
    setSegments(prev => prev.map((s, idx) => (idx === i ? val : s)))
  }

  const handleShuffle = () => {
    setSegments(prev => [...prev].sort(() => Math.random() - 0.5))
    setShowResult(false)
  }

  const handleClear = () => {
    setSegments([])
    setShowResult(false)
    setResult(null)
  }

  return (
    <main className={styles.main}>
      {/* Header */}
      <header className={styles.header}>
        <p className={styles.headerEyebrow}>✦ CUSTOM ✦</p>
        <h1 className={styles.title}>Roulette</h1>
        <p className={styles.headerSub}>── SPIN OF FATE ──</p>
      </header>

      {/* Content */}
      <div className={styles.content}>
        {/* Wheel column */}
        <div className={styles.wheelCol}>
          <div className={styles.wheelWrapper}>
            {/* Pointer arrow */}
            <div className={styles.pointer} />
            <RouletteWheel segments={segments} angle={angle} size={380} />
          </div>

          {/* Spin button */}
          <button
            className={`${styles.spinBtn} ${spinning || segments.length < 2 ? styles.spinBtnDisabled : ''}`}
            onClick={spin}
            disabled={spinning || segments.length < 2}
          >
            {spinning ? 'Spinning...' : 'SPIN'}
          </button>

          {/* Result */}
          {showResult && result && (
            <div className={styles.result}>
              <p className={styles.resultLabel}>RESULT</p>
              <p className={styles.resultValue}>{result}</p>
            </div>
          )}

          {segments.length < 2 && (
            <p className={styles.hint}>Add at least 2 options to spin</p>
          )}
        </div>

        {/* Options panel */}
        <OptionsPanel
          segments={segments}
          onAdd={handleAdd}
          onRemove={handleRemove}
          onEdit={handleEdit}
          onShuffle={handleShuffle}
          onClear={handleClear}
        />
      </div>
    </main>
  )
}
