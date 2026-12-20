import { useCallback, useEffect, useRef, useState } from 'react'

export default function TerminalTransition({ mode, logs, onComplete,}) {
  const isShutdown = mode === 'shutting-down'
  const [visibleCount, setVisibleCount] = useState(1)
  const feedRef = useRef(null)
  const completedRef = useRef(false)

  const finishOnce = useCallback(() => {
    if (completedRef.current) return
    completedRef.current = true
    onComplete()
  }, [onComplete])

  useEffect(() => {
    completedRef.current = false
    const timers = logs.map((entry, idx) =>
      window.setTimeout(() => {
        setVisibleCount(idx + 1)
      }, entry.delay),
    )

    const lastDelay = logs.length > 0 ? logs[logs.length - 1].delay : 0
    const finishTimer = window.setTimeout(
      () => {
        finishOnce()
      },
      lastDelay + (isShutdown ? 320 : 220),
    )

    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      window.clearTimeout(finishTimer)
    }
  }, [finishOnce, isShutdown, logs])

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight
    }
  }, [visibleCount])

  useEffect(() => {
    if (isShutdown) {
      return undefined
    }
    const handleKey = (event) => {
      if (event.key === 'Enter' || event.key === 'Escape') {
        event.preventDefault()
        finishOnce()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [finishOnce, isShutdown])

  let progressPct;
  if (isShutdown) {
    progressPct = Math.max(0, Math.round(((logs.length - visibleCount) / logs.length) * 100));
  } else {
    progressPct = Math.min(100, Math.round((visibleCount / logs.length) * 100));
  }

  return (
    <section className={`transition-stage ${isShutdown ? 'is-shutting-down' : 'is-booting'}`} aria-live="polite" aria-label={isShutdown ? 'System shutting down' : 'System booting up'}>
      <div className="terminal-log-box">
        <div className="terminal-log-header">
          <span>SYS9109 {isShutdown ? 'SHUTTING DOWN' : 'STARTING UP'}</span>
          <div className="terminal-log-meta">
            <span>{progressPct}%</span>
            {!isShutdown && (
              <button type="button" className="boot-skip-btn" onClick={finishOnce}>[SKIP]</button>
            )}
          </div>
        </div>

        <div ref={feedRef} className="tty-log-feed">
          {logs.slice(0, visibleCount).map((entry, index) => {
            if (entry.kind === 'kern') {
              return (
                <div key={`${index}-${entry.text}`} className="terminal-log-line">
                  <span className="log-ts">[{entry.ts}]</span>
                  <span className="log-msg">{entry.text}</span>
                </div>
              )
            }

            return (
              <div key={`${index}-${entry.text}`} className={`terminal-log-line ${entry.kind === 'ok' ? 'is-ok' : 'is-info'}`}>
                <span className="log-bracket">
                  [<span className="log-tag">{entry.tag}</span>]
                </span>
                <span className="log-msg">{entry.text}</span>
              </div>
            )
          })}
          {!isShutdown && (
            <div className="terminal-cursor-line" aria-hidden="true">
              <span className="tty-cursor">_</span>
            </div>
          )}
        </div>

        <div className="terminal-progress-track" aria-hidden="true">
          <div className="terminal-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>
    </section>
  )
}