import { Link } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'
import useResults from '../hooks/useResults'
import ScoreBar from '../components/ScoreBar'

function ResultsPage() {
  const { results } = useResults()
  const sorted = [...results].sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  )

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-bark mb-2">Results</h1>
      <p className="text-bark-light font-semibold mb-6">Your quiz attempt history</p>

      {sorted.length === 0 ? (
        <div className="text-center py-16 bg-surface rounded-xl border-2 border-dashed border-sand-dark">
          <ClipboardList size={48} className="mx-auto text-bark-light/70 mb-4 animate-float" />
          <p className="text-lg font-extrabold text-bark-light mb-1">No results yet</p>
          <p className="text-sm font-medium text-bark-light/70">Take a quiz to see your results!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map((attempt) => (
            <Link key={attempt.id} to={`/results/${attempt.id}`}
              className="block bg-surface border border-sand-dark/60 rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-extrabold text-bark">{attempt.quizTitle}</h3>
                <span className="text-xs font-bold text-bark-light bg-sand px-2.5 py-1 rounded-md">
                  {new Date(attempt.completedAt).toLocaleDateString()}
                </span>
              </div>
              <ScoreBar percentage={attempt.percentage} />
              <p className="text-xs font-bold text-bark-light mt-1">
                {attempt.score} / {attempt.total} correct
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default ResultsPage
