'use client'

import { useState } from 'react'
import { QuizQuestion } from '@/lib/curriculum'

interface Props {
  questions: QuizQuestion[]
  color: string
  onComplete?: (score: number) => void
}

export default function QuizEngine({ questions, color, onComplete }: Props) {
  const [idx, setIdx] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const pick = (i: number) => {
    if (chosen !== null) return
    setChosen(i)
    if (i === questions[idx].ans) setScore(s => s + 1)
  }

  const next = () => {
    if (idx < questions.length - 1) {
      setIdx(i => i + 1)
      setChosen(null)
    } else {
      setDone(true)
    }
  }

  const reset = () => {
    setIdx(0)
    setChosen(null)
    setScore(0)
    setDone(false)
  }

  if (done) {
    const pct = score / questions.length
    const grade = pct === 1 ? 'Perfect — you\'ve got this module.' : pct >= 0.7 ? 'Strong. Review what you missed and move on.' : 'Revisit the lesson content, then retake.'
    return (
      <div style={{ textAlign: 'center', padding: '2rem 0' }}>
        <div style={{ fontSize: 56, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1 }}>
          {score}
          <span style={{ fontSize: 24, fontWeight: 400, color: 'var(--text-secondary)' }}>/{questions.length}</span>
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-secondary)', margin: '8px 0 24px' }}>{grade}</div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={reset} style={{
            padding: '8px 18px', fontSize: 13, borderRadius: 8, cursor: 'pointer',
            border: '0.5px solid var(--border-medium)', background: 'var(--bg-secondary)',
            color: 'var(--text-primary)', fontFamily: 'inherit',
          }}>
            Retake quiz
          </button>
          {onComplete && (
            <button onClick={() => onComplete(score)} style={{
              padding: '8px 18px', fontSize: 13, borderRadius: 8, cursor: 'pointer',
              border: `1.5px solid ${color}`, background: 'transparent',
              color, fontFamily: 'inherit', fontWeight: 500,
            }}>
              Mark complete ↗
            </button>
          )}
        </div>
      </div>
    )
  }

  const q = questions[idx]

  return (
    <div>
      {/* Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>
        <span>Question {idx + 1} of {questions.length}</span>
        <span style={{ color }}>Score: {score}</span>
      </div>
      <div style={{ height: 3, background: 'var(--border-light)', borderRadius: 2, marginBottom: 16 }}>
        <div style={{
          height: 3, background: color, borderRadius: 2,
          width: `${(idx / questions.length) * 100}%`,
          transition: 'width 0.3s ease',
        }} />
      </div>

      {/* Question */}
      <div style={{
        fontSize: 15, fontWeight: 500, color: 'var(--text-primary)',
        marginBottom: 16, lineHeight: 1.55,
      }}>
        {q.q}
      </div>

      {/* Options */}
      {q.opts.map((opt, i) => {
        let bg = 'var(--bg-primary)'
        let border = 'var(--border-medium)'
        let col = 'var(--text-primary)'

        if (chosen !== null) {
          if (i === q.ans) {
            bg = '#E1F5EE'; border = '#1D9E75'; col = '#085041'
          } else if (i === chosen && i !== q.ans) {
            bg = '#FCEBEB'; border = '#E24B4A'; col = '#791F1F'
          }
        }

        return (
          <button
            key={i}
            onClick={() => pick(i)}
            disabled={chosen !== null}
            style={{
              display: 'block', width: '100%', textAlign: 'left',
              padding: '11px 14px', marginBottom: 8, fontSize: 14,
              borderRadius: 8, fontFamily: 'inherit', lineHeight: 1.4,
              cursor: chosen !== null ? 'default' : 'pointer',
              border: `0.5px solid ${border}`,
              background: bg, color: col,
              transition: 'background 0.15s, border-color 0.15s',
            }}
          >
            {opt}
          </button>
        )
      })}

      {/* Explanation */}
      {chosen !== null && (
        <>
          <div style={{
            background: 'var(--bg-secondary)', borderRadius: 8,
            padding: '12px 14px', fontSize: 13, color: 'var(--text-secondary)',
            lineHeight: 1.6, marginTop: 8, marginBottom: 14,
          }}>
            <strong style={{
              fontWeight: 600,
              color: chosen === q.ans ? '#1D9E75' : '#E24B4A'
            }}>
              {chosen === q.ans ? 'Correct. ' : 'Not quite. '}
            </strong>
            {q.explain}
          </div>
          <button onClick={next} style={{
            padding: '8px 18px', fontSize: 13, borderRadius: 8, cursor: 'pointer',
            border: '0.5px solid var(--border-medium)', background: 'var(--bg-secondary)',
            color: 'var(--text-primary)', fontFamily: 'inherit',
          }}>
            {idx < questions.length - 1 ? 'Next question →' : 'See results →'}
          </button>
        </>
      )}
    </div>
  )
}
