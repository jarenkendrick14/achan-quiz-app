import { Flame, Zap, TrendingUp } from 'lucide-react'

interface ScoreBarProps {
  percentage: number
  label?: string
}

function ScoreBar({ percentage, label }: ScoreBarProps) {
  const color = percentage >= 80 ? 'bg-moss' : percentage >= 60 ? 'bg-amber' : 'bg-ember'
  const Icon = percentage >= 80 ? Flame : percentage >= 60 ? Zap : TrendingUp

  return (
    <div>
      {label && <span className="text-sm font-bold text-bark-light">{label}</span>}
      <div className="flex items-center gap-2 min-w-0">
        <div className="flex-1 bg-sand rounded-full h-2.5 overflow-hidden">
          <div
            className={`h-2.5 rounded-full transition-all duration-700 ease-out ${color}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="shrink-0 flex items-center justify-end gap-1 text-sm font-extrabold text-bark w-14 sm:w-16 text-right">
          <Icon size={13} /> {percentage}%
        </span>
      </div>
    </div>
  )
}

export default ScoreBar
