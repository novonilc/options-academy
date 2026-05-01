'use client'

import { useState } from 'react'
import { ModuleData } from '@/lib/curriculum'
import PnLChart from './PnLChart'
import QuizEngine from './QuizEngine'

interface Props {
  mod: ModuleData
  onComplete: (moduleId: number, lessonIdx: number) => void
  completedLessons: Record<number, boolean>
}

export default function ModuleContent({ mod, onComplete, completedLessons }: Props) {
  const [lessonIdx, setLessonIdx] = useState(0)
  const [view, setView] = useState<'learn' | 'quiz'>('learn')

  const lesson = mod.lessons[lessonIdx]
  if (!lesson) return null

  const btnBase: React.CSSProperties = {
    padding: '6px 13px', fontSize: 12, borderRadius: 6, cursor: 'pointer',
    fontFamily: 'inherit', border: '0.5px solid var(--border-medium)',
    background: 'transparent', color: 'var(--text-secondary)',
    transition: 'all 0.15s',
  }

  return (
    <div>
      {/* Lesson selector */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 18 }}>
        {mod.lessons.map((l, i) => {
          const active = lessonIdx === i
          const done = completedLessons[i]
          return (
            <button
              key={i}
              onClick={() => { setLessonIdx(i); setView('learn') }}
              style={{
                ...btnBase,
                border: active ? `1.5px solid ${mod.color.border}` : '0.5px solid var(--border-medium)',
                background: active ? mod.color.bg : 'transparent',
                color: active ? mod.color.text : 'var(--text-secondary)',
                fontWeight: active ? 500 : 400,
                display: 'flex', alignItems: 'center', gap: 4,
              }}
            >
              {done && <span style={{ fontSize: 10, color: mod.color.border }}>✓</span>}
              {i + 1}. {l.title}
            </button>
          )
        })}
      </div>

      {/* View toggle */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 18 }}>
        {(['learn', 'quiz'] as const).map(v => (
          <button
            key={v}
            onClick={() => setView(v)}
            style={{
              ...btnBase,
              fontSize: 13,
              border: view === v ? `1.5px solid ${mod.color.border}` : '0.5px solid var(--border-medium)',
              background: view === v ? mod.color.bg : 'transparent',
              color: view === v ? mod.color.text : 'var(--text-secondary)',
              fontWeight: view === v ? 500 : 400,
            }}
          >
            {v === 'learn' ? 'Learn' : `Quiz (${lesson.quiz.length}Q)`}
          </button>
        ))}
      </div>

      {/* LEARN VIEW */}
      {view === 'learn' && (
        <div>
          {lesson.pnlType && lesson.pnlParams && lesson.lineColor && (
            <div style={{ marginBottom: 20, borderRadius: 12, overflow: 'hidden', border: '0.5px solid var(--border-light)' }}>
              <PnLChart
                type={lesson.pnlType}
                params={lesson.pnlParams}
                color={lesson.lineColor}
                height={220}
              />
            </div>
          )}

          <div style={{ display: 'grid', gap: 10 }}>
            {lesson.theory.map((card, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--bg-primary)',
                  border: '0.5px solid var(--border-light)',
                  borderRadius: 10,
                  padding: '12px 14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                  <span style={{
                    fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 4,
                    background: card.tag.bg, color: card.tag.text,
                  }}>
                    {card.label}
                  </span>
                  <span style={{
                    fontSize: 11, color: 'var(--text-tertiary)',
                    fontFamily: 'var(--font-mono)',
                  }}>
                    {card.formula}
                  </span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 4, lineHeight: 1.5 }}>
                  {card.def}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {card.practical}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
            <button
              onClick={() => setView('quiz')}
              style={{
                padding: '8px 18px', fontSize: 13, borderRadius: 8, cursor: 'pointer',
                border: `1.5px solid ${mod.color.border}`,
                background: mod.color.bg, color: mod.color.text,
                fontFamily: 'inherit', fontWeight: 500,
              }}
            >
              Take lesson quiz →
            </button>
          </div>
        </div>
      )}

      {/* QUIZ VIEW */}
      {view === 'quiz' && (
        <QuizEngine
          questions={lesson.quiz}
          color={mod.color.border}
          onComplete={(score) => {
            if (score >= Math.ceil(lesson.quiz.length * 0.6)) {
              onComplete(mod.id, lessonIdx)
            }
          }}
        />
      )}
    </div>
  )
}
