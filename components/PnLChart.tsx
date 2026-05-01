'use client'

import { useRef, useEffect, useState } from 'react'
import { calcPnL, StrategyType, StrategyParams } from '@/lib/pnl'

interface Props {
  type: StrategyType
  params: StrategyParams
  color: string
  height?: number
}

export default function PnLChart({ type, params, color, height = 220 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [hover, setHover] = useState<number | null>(null)

  const center = params.stock || 540
  const rng = 65
  const minP = center - rng
  const maxP = center + rng
  const prices = Array.from({ length: 300 }, (_, i) => minP + (i / 299) * (maxP - minP))
  const pnls = prices.map(p => calcPnL(type, p, params))
  const maxY = Math.max(...pnls, 300)
  const minY = Math.min(...pnls, -300)
  const pad = Math.max(Math.abs(maxY), Math.abs(minY)) * 0.15
  const yMax = maxY + pad
  const yMin = minY - pad

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const W = canvas.width
    const H = canvas.height
    const PL = 64, PR = 16, PT = 22, PB = 32
    const PW = W - PL - PR
    const PH = H - PT - PB
    const xc = (x: number) => PL + ((x - minP) / (maxP - minP)) * PW
    const yc = (y: number) => PT + ((yMax - y) / (yMax - yMin)) * PH

    ctx.clearRect(0, 0, W, H)

    // zero line
    ctx.strokeStyle = 'rgba(136,135,128,0.3)'
    ctx.lineWidth = 1
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.moveTo(PL, yc(0))
    ctx.lineTo(W - PR, yc(0))
    ctx.stroke()
    ctx.setLineDash([])

    // strike verticals
    const strikes: number[] = []
    if (params.strike) strikes.push(params.strike)
    if (params.shortStrike) strikes.push(params.shortStrike)
    if (params.longStrike) strikes.push(params.longStrike)
    if (params.shortCall) strikes.push(params.shortCall)
    if (params.longCall) strikes.push(params.longCall)

    strikes.forEach(k => {
      if (k < minP || k > maxP) return
      ctx.strokeStyle = 'rgba(136,135,128,0.18)'
      ctx.lineWidth = 1
      ctx.setLineDash([3, 3])
      ctx.beginPath()
      ctx.moveTo(xc(k), PT)
      ctx.lineTo(xc(k), H - PB)
      ctx.stroke()
      ctx.setLineDash([])
      ctx.fillStyle = '#888780'
      ctx.font = '10px Inter, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(`$${k}`, xc(k), PT - 6)
    })

    // profit fill
    ctx.beginPath()
    ctx.moveTo(xc(prices[0]), yc(0))
    prices.forEach((p, i) => {
      const v = pnls[i]
      ctx.lineTo(xc(p), v >= 0 ? yc(v) : yc(0))
    })
    ctx.closePath()
    ctx.fillStyle = 'rgba(29,158,117,0.10)'
    ctx.fill()

    // loss fill
    ctx.beginPath()
    ctx.moveTo(xc(prices[0]), yc(0))
    prices.forEach((p, i) => {
      const v = pnls[i]
      ctx.lineTo(xc(p), v < 0 ? yc(v) : yc(0))
    })
    ctx.closePath()
    ctx.fillStyle = 'rgba(226,75,74,0.10)'
    ctx.fill()

    // P&L line
    ctx.beginPath()
    ctx.strokeStyle = color
    ctx.lineWidth = 2.5
    prices.forEach((p, i) => {
      i === 0 ? ctx.moveTo(xc(p), yc(pnls[i])) : ctx.lineTo(xc(p), yc(pnls[i]))
    })
    ctx.stroke()

    // axes
    ctx.strokeStyle = 'rgba(136,135,128,0.25)'
    ctx.lineWidth = 0.5
    ctx.beginPath()
    ctx.moveTo(PL, PT)
    ctx.lineTo(PL, H - PB)
    ctx.lineTo(W - PR, H - PB)
    ctx.stroke()

    // y-axis labels
    ctx.fillStyle = '#888780'
    ctx.font = '10px Inter, sans-serif'
    ctx.textAlign = 'right'
    const yTicks = [-1, -0.5, 0, 0.5, 1].map(t => yMin + (t + 1) / 2 * (yMax - yMin))
    yTicks.forEach(v => {
      const y = yc(v)
      if (y < PT + 8 || y > H - PB - 8) return
      ctx.fillText((v >= 0 ? '+' : '') + '$' + Math.round(Math.abs(v)), PL - 4, y + 3)
    })

    // x-axis labels
    ctx.textAlign = 'center'
    ;[minP, center, maxP].forEach(v => {
      ctx.fillText('$' + Math.round(v), xc(v), H - PB + 12)
    })

    // current price dashed line
    ctx.strokeStyle = 'rgba(136,135,128,0.4)'
    ctx.lineWidth = 1
    ctx.setLineDash([2, 2])
    ctx.beginPath()
    ctx.moveTo(xc(center), PT)
    ctx.lineTo(xc(center), H - PB)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.fillStyle = '#888780'
    ctx.font = '10px Inter, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('now', xc(center), H - PB + 24)

    // hover
    if (hover !== null) {
      const hpnl = calcPnL(type, hover, params)
      ctx.strokeStyle = color
      ctx.lineWidth = 1
      ctx.setLineDash([3, 3])
      ctx.beginPath()
      ctx.moveTo(xc(hover), PT)
      ctx.lineTo(xc(hover), H - PB)
      ctx.stroke()
      ctx.setLineDash([])
      ctx.beginPath()
      ctx.arc(xc(hover), yc(hpnl), 4, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.fill()
    }
  }, [type, params, color, hover, pnls, minP, maxP, yMax, yMin, center, prices])

  const onMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = ref.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const PL = 64, PR = 16
    const PW = canvas.width - PL - PR
    const price = minP + ((x - PL) / PW) * (maxP - minP)
    setHover(price >= minP && price <= maxP ? Math.round(price) : null)
  }

  const hpnl = hover !== null ? calcPnL(type, hover, params) : null

  return (
    <div style={{ position: 'relative', marginBottom: 8 }}>
      <canvas
        ref={ref}
        width={620}
        height={height}
        style={{ width: '100%', height, cursor: 'crosshair', display: 'block' }}
        onMouseMove={onMouseMove}
        onMouseLeave={() => setHover(null)}
        role="img"
        aria-label={`P&L diagram for ${type} strategy — hover to see P&L at each price`}
      />
      {hover !== null && (
        <div style={{
          position: 'absolute', top: 8, right: 8,
          background: 'var(--bg-primary)',
          border: `1px solid ${color}`,
          borderRadius: 8, padding: '6px 10px', fontSize: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          pointerEvents: 'none',
        }}>
          <div style={{ color: 'var(--text-secondary)', marginBottom: 2 }}>
            SPY <strong style={{ color: 'var(--text-primary)' }}>${hover}</strong>
          </div>
          <div style={{
            fontWeight: 600,
            color: (hpnl ?? 0) >= 0 ? 'var(--profit)' : 'var(--loss)',
            fontSize: 15
          }}>
            {(hpnl ?? 0) >= 0 ? '+' : ''}${hpnl?.toFixed(0)}
          </div>
        </div>
      )}
    </div>
  )
}
