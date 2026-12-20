import { useMemo } from 'react'

export default function ContributionGraph({ data, fallback }) {
  const { total, weeks, activeDays } = useMemo(() => {
    let entries = []
    let totalCount = fallback.fallbackTotal

    if (data && Array.isArray(data.contributions) && data.contributions.length > 0) {
      entries = data.contributions.map((item) => ({
        date: item.date,
        count: item.count ?? 0,
        level: Math.min(4, Math.max(0, item.level ?? 0)),
      }))
      totalCount = data.total?.lastYear ?? entries.reduce((acc, d) => acc + d.count, 0)
    } else {
      const levels = fallback.fallbackLevels || ''
      const baseDate = new Date(`${fallback.fallbackStart}T00:00:00Z`)
      entries = Array.from(levels).map((ch, idx) => {
        const d = new Date(baseDate)
        d.setUTCDate(baseDate.getUTCDate() + idx)
        const level = Number(ch) || 0
        return {
          date: d.toISOString().slice(0, 10),
          count: level,
          level,
        }
      })
    }

    const padded = [...entries]
    if (padded.length > 0) {
      const firstDay = new Date(`${padded[0].date}T00:00:00Z`).getUTCDay()
      for (let i = 0; i < firstDay; i += 1) {
        padded.unshift({ date: '', count: 0, level: -1 })
      }
    }

    const weekCols = []
    for (let i = 0; i < padded.length; i += 7) {
      weekCols.push(padded.slice(i, i + 7))
    }

    const active = entries.filter((e) => e.level > 0).length
    return {
      total: totalCount,
      weeks: weekCols,
      activeDays: active,
    }
  }, [data, fallback])

  return (
    <section id="projects-contributions" className="contrib-block" aria-label="GitHub Contribution View">
      <div className="panel-title-bar">
        <span>GITHUB CONTRIBUTIONS</span>
        <span className="panel-addr">
          {activeDays} ACTIVE DAYS
        </span>
      </div>

      <div className="contrib-grid" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }} role="img" aria-label={`${total} contributions over the past year`}>
        {weeks.map((week, wIdx) => (
          <div key={wIdx} className="contrib-week">
            {week.map((day, dIdx) => {
              if (day.level < 0) {
                return <span key={`${wIdx}-${dIdx}`} className="contrib-cell is-empty" />
              }
              let title;
              if (data && Array.isArray(data.contributions)) {
                title = `${day.date}: ${day.count} contributions`;
              } else {
                title = `${day.date}: activity level ${day.level}`;
              }
              return (
                <span key={day.date || `${wIdx}-${dIdx}`} className={`contrib-cell level-${day.level}`} title={title} />
              )
            })}
          </div>
        ))}
      </div>

      <div className="contrib-legend">
        <span>ACTIVITY</span>
        <div className="contrib-scale">
          <span>LESS</span>
          <span className="contrib-cell level-0" />
          <span className="contrib-cell level-1" />
          <span className="contrib-cell level-2" />
          <span className="contrib-cell level-3" />
          <span className="contrib-cell level-4" />
          <span>MORE</span>
        </div>
      </div>
    </section>
  )
}
