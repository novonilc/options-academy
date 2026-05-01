'use client'

import { useState, useEffect } from 'react'
import { MODULES } from '@/lib/curriculum'
import ModuleContent from '@/components/ModuleContent'
import styles from './page.module.css'

type Progress = Record<number, Record<number, boolean>>

export default function Home() {
  const [screen, setScreen] = useState<'home' | 'module'>('home')
  const [activeModId, setActiveModId] = useState<number | null>(null)
  const [progress, setProgress] = useState<Progress>({})

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ota_progress')
      if (saved) setProgress(JSON.parse(saved))
    } catch {}
  }, [])

  const saveProgress = (next: Progress) => {
    setProgress(next)
    try { localStorage.setItem('ota_progress', JSON.stringify(next)) } catch {}
  }

  const markComplete = (moduleId: number, lessonIdx: number) => {
    const next: Progress = {
      ...progress,
      [moduleId]: { ...(progress[moduleId] || {}), [lessonIdx]: true },
    }
    saveProgress(next)
  }

  const moduleProgress = (modId: number) => {
    const mod = MODULES.find(m => m.id === modId)
    if (!mod) return 0
    const done = Object.keys(progress[modId] || {}).length
    return Math.round((done / mod.lessons.length) * 100)
  }

  const totalProgress = () => {
    const total = MODULES.reduce((sum, m) => sum + m.lessons.length, 0)
    const done = MODULES.reduce((sum, m) => sum + Object.keys(progress[m.id] || {}).length, 0)
    return Math.round((done / total) * 100)
  }

  const activeMod = MODULES.find(m => m.id === activeModId)

  // ── MODULE SCREEN ──
  if (screen === 'module' && activeMod) return (
    <div className={styles.shell}>
      <div className={styles.container}>
        {/* Back */}
        <button
          onClick={() => setScreen('home')}
          className={styles.backBtn}
        >
          ← All modules
        </button>

        {/* Module header */}
        <div className={styles.moduleHeader}>
          <div
            className={styles.moduleIcon}
            style={{ background: activeMod.color.bg, color: activeMod.color.text }}
          >
            {activeMod.icon}
          </div>
          <div>
            <h1 className={styles.moduleTitle}>{activeMod.title}</h1>
            <p className={styles.moduleSubtitle}>{activeMod.subtitle}</p>
          </div>
          <div className={styles.modulePct} style={{ color: activeMod.color.border }}>
            {moduleProgress(activeMod.id)}%
          </div>
        </div>

        <div
          className={styles.moduleDesc}
          style={{ background: activeMod.color.bg, color: activeMod.color.text }}
        >
          {activeMod.desc}
        </div>

        <ModuleContent
          mod={activeMod}
          onComplete={markComplete}
          completedLessons={progress[activeMod.id] || {}}
        />
      </div>
    </div>
  )

  // ── HOME SCREEN ──
  const total = totalProgress()

  return (
    <div className={styles.shell}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.heroHeader}>
          <div className={styles.heroTitle}>Options Trading Academy</div>
          <div className={styles.heroSub}>8 modules · 30 lessons · live P&amp;L simulators · quizzes</div>
        </div>

        {/* Stats */}
        <div className={styles.statGrid}>
          {[
            { label: 'Overall progress', value: total + '%' },
            { label: 'Modules', value: '8' },
            { label: 'Daily commitment', value: '2–3 hrs' },
            { label: 'Timeline', value: '6 weeks' },
          ].map((s, i) => (
            <div key={i} className={styles.statCard}>
              <div className={styles.statVal}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Master progress bar */}
        <div className={styles.masterBarWrap}>
          <div className={styles.masterBar} style={{ width: `${total}%` }} />
        </div>

        {/* Module list */}
        <div className={styles.moduleList}>
          {MODULES.map((mod, i) => {
            const pct = moduleProgress(mod.id)
            const prevDone = i === 0 || moduleProgress(i - 1) > 0
            return (
              <div
                key={mod.id}
                className={styles.moduleRow}
                onClick={() => { setActiveModId(mod.id); setScreen('module') }}
                style={{
                  borderColor: pct > 0 ? mod.color.border : 'var(--border-light)',
                  opacity: prevDone ? 1 : 0.55,
                  cursor: 'pointer',
                }}
              >
                <div
                  className={styles.rowIcon}
                  style={{ background: mod.color.bg, color: mod.color.text }}
                >
                  {mod.icon}
                </div>
                <div className={styles.rowBody}>
                  <div className={styles.rowTitleLine}>
                    <span className={styles.rowTitle}>{mod.title}</span>
                    {pct === 100 && (
                      <span className={styles.badge} style={{ background: '#E1F5EE', color: '#085041' }}>complete</span>
                    )}
                    {pct > 0 && pct < 100 && (
                      <span className={styles.badge} style={{ background: '#EEEDFE', color: '#3C3489' }}>in progress</span>
                    )}
                  </div>
                  <div className={styles.rowSub}>{mod.subtitle}</div>
                  {pct > 0 && pct < 100 && (
                    <div className={styles.rowBar}>
                      <div className={styles.rowBarFill} style={{ width: `${pct}%`, background: mod.color.border }} />
                    </div>
                  )}
                </div>
                <div className={styles.rowRight}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: pct > 0 ? mod.color.border : 'var(--text-secondary)' }}>{pct}%</div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{mod.lessons.length} lessons</div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Quick reference */}
        <div className={styles.cheatSheet}>
          <div className={styles.cheatTitle}>Quick reference — trade entry rules</div>
          {[
            ['IVR for selling', '> 35% | Ideal > 50%', '#534AB7', '#EEEDFE', '#3C3489'],
            ['IVR for buying (calendars)', '< 20%', '#BA7517', '#FAEEDA', '#633806'],
            ['Entry DTE', '30–45 DTE | Close at 50% profit or 21 DTE', '#1D9E75', '#E1F5EE', '#085041'],
            ['Short strike delta', '0.16–0.30 (70–84% probability)', '#D85A30', '#FAECE7', '#712B13'],
            ['Credit rule', '≥ 25–30% of spread width', '#185FA5', '#E6F1FB', '#0C447C'],
            ['Position sizing', '≤ 2–5% of account per trade', '#D4537E', '#FBEAF0', '#72243E'],
          ].map(([label, val, , bg, col], i) => (
            <div key={i} className={styles.cheatRow}>
              <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{label}</span>
              <span style={{ fontSize: 12, fontWeight: 500, padding: '2px 8px', borderRadius: 4, background: bg, color: col }}>
                {val}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
