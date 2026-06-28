import { BarChart3, ClipboardList, Trophy, TrendingUp } from 'lucide-react'
import useResults from '../hooks/useResults'
import useTagStats from '../hooks/useTagStats'
import ScoreBar from '../components/ScoreBar'

function ProgressPage() {
  const { results } = useResults()
  const { tagStats } = useTagStats(results)
  const sorted = [...results].sort(
    (a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()
  )

  const totalAttempts = sorted.length
  const totalQuestions = sorted.reduce((sum, attempt) => sum + attempt.total, 0)
  const average = totalAttempts
    ? Math.round(sorted.reduce((sum, attempt) => sum + attempt.percentage, 0) / totalAttempts)
    : 0
  const best = totalAttempts ? Math.max(...sorted.map((attempt) => attempt.percentage)) : 0
  const latest = sorted.at(-1)?.percentage ?? 0
  const previous = sorted.at(-2)?.percentage
  const trend = previous === undefined ? 0 : latest - previous
  const topicStats = [...tagStats].sort((a, b) => b.totalAnswered - a.totalAnswered)

  const chartWidth = 560
  const chartHeight = 180
  const padding = 18
  const points = sorted.map((attempt, index) => {
    const x = sorted.length === 1
      ? chartWidth / 2
      : padding + (index / (sorted.length - 1)) * (chartWidth - padding * 2)
    const y = chartHeight - padding - (attempt.percentage / 100) * (chartHeight - padding * 2)
    return `${x},${y}`
  }).join(' ')

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-bark mb-2">Progress</h1>
        <p className="text-bark-light font-semibold">Track whether your scores are actually moving up</p>
      </div>

      {totalAttempts === 0 ? (
        <div className="text-center py-16 bg-surface rounded-xl border-2 border-dashed border-sand-dark">
          <ClipboardList size={48} className="mx-auto text-bark-light/70 mb-4 animate-float" />
          <p className="text-lg font-extrabold text-bark-light mb-1">No progress yet</p>
          <p className="text-sm font-medium text-bark-light/70">Take a quiz to start building your trend.</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-surface border border-sand-dark/60 rounded-xl p-4 shadow-sm">
              <p className="text-xs font-bold text-bark-light mb-1">Average</p>
              <p className="text-2xl font-extrabold text-bark">{average}%</p>
            </div>
            <div className="bg-surface border border-sand-dark/60 rounded-xl p-4 shadow-sm">
              <p className="text-xs font-bold text-bark-light mb-1">Latest</p>
              <p className="flex items-center gap-2 text-2xl font-extrabold text-bark">
                {latest}%
                {previous !== undefined && (
                  <span className={`text-xs font-bold ${trend >= 0 ? 'text-moss' : 'text-ember'}`}>
                    {trend >= 0 ? '+' : ''}{trend}
                  </span>
                )}
              </p>
            </div>
            <div className="bg-surface border border-sand-dark/60 rounded-xl p-4 shadow-sm">
              <p className="text-xs font-bold text-bark-light mb-1">Best</p>
              <p className="flex items-center gap-2 text-2xl font-extrabold text-bark">
                <Trophy size={20} className="text-amber" /> {best}%
              </p>
            </div>
            <div className="bg-surface border border-sand-dark/60 rounded-xl p-4 shadow-sm">
              <p className="text-xs font-bold text-bark-light mb-1">Questions</p>
              <p className="text-2xl font-extrabold text-bark">{totalQuestions}</p>
            </div>
          </div>

          <section className="bg-surface border border-sand-dark/60 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="flex items-center gap-2 font-extrabold text-bark">
                <TrendingUp size={18} className="text-clay" /> Score Trend
              </h2>
              <span className="text-xs font-bold text-bark-light">{totalAttempts} attempt{totalAttempts !== 1 && 's'}</span>
            </div>

            <div className="overflow-x-auto">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full min-w-[360px]">
                <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} stroke="var(--color-sand-dark)" strokeWidth="2" />
                <line x1={padding} y1={padding} x2={padding} y2={chartHeight - padding} stroke="var(--color-sand-dark)" strokeWidth="2" />
                <line x1={padding} y1={chartHeight / 2} x2={chartWidth - padding} y2={chartHeight / 2} stroke="var(--color-sand-dark)" strokeDasharray="4 6" />
                {sorted.length > 1 && (
                  <polyline points={points} fill="none" stroke="var(--color-clay)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                )}
                {sorted.map((attempt, index) => {
                  const [x, y] = points.split(' ')[index].split(',').map(Number)
                  return (
                    <g key={attempt.id}>
                      <circle cx={x} cy={y} r="6" fill="var(--color-clay)" />
                      <text x={x} y={Math.max(14, y - 12)} textAnchor="middle" fill="var(--color-bark)" className="text-[12px] font-bold">
                        {attempt.percentage}%
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>
          </section>

          <div className="grid gap-4 md:grid-cols-2">
            <section className="bg-surface border border-sand-dark/60 rounded-xl p-5 shadow-sm">
              <h2 className="flex items-center gap-2 font-extrabold text-bark mb-4">
                <BarChart3 size={18} className="text-sky" /> Topic Accuracy
              </h2>
              {topicStats.length === 0 ? (
                <p className="text-sm font-medium text-bark-light">Add tags to questions to see topic progress.</p>
              ) : (
                <div className="space-y-3">
                  {topicStats.map((stat) => (
                    <div key={stat.tag}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-extrabold text-bark capitalize">{stat.tag}</span>
                        <span className="text-xs font-bold text-bark-light">{stat.totalCorrect}/{stat.totalAnswered}</span>
                      </div>
                      <ScoreBar percentage={stat.accuracy} />
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="bg-surface border border-sand-dark/60 rounded-xl p-5 shadow-sm">
              <h2 className="font-extrabold text-bark mb-4">Recent Attempts</h2>
              <div className="space-y-3">
                {[...sorted].reverse().slice(0, 6).map((attempt) => (
                  <div key={attempt.id}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-bold text-bark">{attempt.quizTitle}</span>
                      <span className="text-xs font-bold text-bark-light">
                        {new Date(attempt.completedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <ScoreBar percentage={attempt.percentage} />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProgressPage
