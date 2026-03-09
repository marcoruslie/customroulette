'use client'

import { useRef, useEffect, useCallback } from 'react'

const COLORS = [
  '#e63946', '#f4a261', '#2a9d8f', '#457b9d', '#e9c46a',
  '#9b5de5', '#f72585', '#4cc9f0', '#06d6a0', '#ffd166',
  '#ef476f', '#118ab2', '#ff6b6b', '#a8dadc', '#c77dff',
]

export function getSegmentColor(index: number): string {
  return COLORS[index % COLORS.length]
}

interface RouletteWheelProps {
  segments: string[]
  angle: number
  size?: number
}

export default function RouletteWheel({ segments, angle, size = 380 }: RouletteWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const W = canvas.width
    const H = canvas.height
    const cx = W / 2
    const cy = H / 2
    const r = Math.min(cx, cy) - 12

    ctx.clearRect(0, 0, W, H)

    if (segments.length === 0) {
      // Empty state
      ctx.fillStyle = '#1a1a2e'
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = '#c9a84c'
      ctx.lineWidth = 4
      ctx.stroke()
      ctx.fillStyle = '#c9a84c88'
      ctx.font = "bold 18px 'DM Mono', 'Courier New'"
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('ADD OPTIONS', cx, cy)
      return
    }

    const arc = (Math.PI * 2) / segments.length

    segments.forEach((seg, i) => {
      const start = angle + arc * i - Math.PI / 2
      const end = start + arc
      const color = getSegmentColor(i)

      // Segment
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, r, start, end)
      ctx.closePath()
      ctx.fillStyle = color
      ctx.fill()
      ctx.strokeStyle = '#0d0d1a'
      ctx.lineWidth = 2
      ctx.stroke()

      // Label
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(start + arc / 2)
      ctx.textAlign = 'right'
      ctx.fillStyle = '#fff'
      ctx.shadowColor = '#000'
      ctx.shadowBlur = 4
      const fontSize = Math.max(10, Math.min(18, r / (segments.length * 0.65)))
      ctx.font = `bold ${fontSize}px 'DM Mono', 'Courier New'`
      const maxLen = Math.floor((r * 0.55) / (fontSize * 0.6))
      const label = seg.length > maxLen ? seg.slice(0, maxLen - 1) + '…' : seg
      ctx.fillText(label, r - 16, fontSize / 3)
      ctx.restore()
    })

    // Outer ring
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.strokeStyle = '#c9a84c'
    ctx.lineWidth = 5
    ctx.stroke()

    // Outer tick marks
    for (let i = 0; i < segments.length; i++) {
      const tickAngle = angle + arc * i - Math.PI / 2
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(tickAngle)
      ctx.beginPath()
      ctx.moveTo(r, 0)
      ctx.lineTo(r + 8, 0)
      ctx.strokeStyle = '#c9a84c'
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.restore()
    }

    // Inner hub
    ctx.beginPath()
    ctx.arc(cx, cy, r * 0.13, 0, Math.PI * 2)
    ctx.fillStyle = '#0d0d1a'
    ctx.fill()
    ctx.strokeStyle = '#c9a84c'
    ctx.lineWidth = 3
    ctx.stroke()

    // Center dot
    ctx.beginPath()
    ctx.arc(cx, cy, 5, 0, Math.PI * 2)
    ctx.fillStyle = '#c9a84c'
    ctx.fill()
  }, [segments, angle])

  useEffect(() => {
    draw()
  }, [draw])

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      style={{
        display: 'block',
        borderRadius: '50%',
        boxShadow: '0 0 60px #c9a84c22, 0 0 120px #00000088',
      }}
    />
  )
}
