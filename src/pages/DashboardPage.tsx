import { Link } from 'react-router-dom'
import { Plus, BookOpen, ArrowRight, AlertTriangle } from 'lucide-react'
import useQuizzes from '../hooks/useQuizzes'
import useResults from '../hooks/useResults'
import QuizCard from '../components/QuizCard'
import ScoreBar from '../components/ScoreBar'
import ImportExportBar from '../components/ImportExportBar'
import TagBadge from '../components/TagBadge'

function DashboardPage() {
  const { quizzes, deleteQuiz, importQuizzes } = useQuizzes()
  const { results, getRecentResults } = useResults()

  // Dashboard cards are derived from attempts so the home screen always reflects current study data.
  const recentResults = getRecentResults(3)
  const latestResult = recentResults[0]
  const previousResult = recentResults[1]
  const trend = latestResult && previousResult ? latestResult.percentage - previousResult.percentage : null
  const missedAnswers = results.flatMap((result) => result.answers.filter((answer) => !answer.correct))
  const missedTags = [...new Set(missedAnswers.flatMap((answer) => answer.tags))].slice(0, 4)

  return (
    <div>
      <div className="flex flex-col gap-5 mb-8 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-bark">Dashboard</h1>
          <p className="text-bark-light font-semibold mt-1">Ready to study?</p>
        </div>
        <div className="grid w-full grid-cols-2 gap-2 lg:w-auto lg:min-w-[560px] lg:grid-cols-[1fr_1fr_auto] lg:items-start">
          <Link
            to="/recall"
            className="col-span-2 flex items-center justify-center gap-1.5 px-4 py-3 bg-clay text-white font-bold rounded-lg bounce-hover shadow-md lg:col-span-1"
          >
            <BookOpen size={16} /> Start Recall
          </Link>
          <Link
            to="/create"
            className="col-span-2 flex items-center justify-center gap-1.5 px-4 py-3 bg-sand text-bark font-bold rounded-lg bounce-hover lg:col-span-1"
          >
            <Plus size={16} /> Create Quiz
          </Link>
          <details className="relative col-span-2 group lg:col-span-1 lg:min-w-36">
            <summary className="cursor-pointer list-none rounded-lg px-3 py-3 text-center text-sm font-bold text-bark-light hover:bg-sand hover:text-bark">
              Data options
            </summary>
            <div className="grid grid-cols-2 gap-2 mt-2 lg:absolute lg:right-0 lg:top-full lg:z-10 lg:w-72 lg:rounded-xl lg:border lg:border-sand-dark lg:bg-surface lg:p-3 lg:shadow-lg">
              <ImportExportBar
                data={quizzes}
                filename="quizzes.json"
                onImport={importQuizzes}
                label="quizzes"
              />
            </div>
          </details>
        </div>
      </div>

      {(recentResults.length > 0 || missedAnswers.length > 0) && (
        <div className="grid gap-4 lg:grid-cols-2 mb-8">
          {recentResults.length > 0 && (
            <div className="bg-surface border border-sand-dark/60 rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-extrabold text-bark">Recent Results</h2>
                <Link to="/results" className="shrink-0 flex items-center gap-1 text-sm font-bold text-clay hover:underline">
                  View all <ArrowRight size={13} />
                </Link>
              </div>
              <div className="space-y-3">
                {recentResults.map((r) => (
                  <div key={r.id}>
                    <p className="text-sm font-bold text-bark-light mb-1">{r.quizTitle}</p>
                    <ScoreBar percentage={r.percentage} />
                    {trend !== null && r.id === latestResult?.id && (
                      <p className={`text-xs font-bold mt-1 ${trend >= 0 ? 'text-moss' : 'text-ember'}`}>
                        {trend >= 0 ? '+' : ''}{trend} from previous attempt
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {missedAnswers.length > 0 && (
            <div className="bg-surface border border-sand-dark/60 rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-extrabold text-bark">Mistake Notebook</h2>
                <Link to="/mistakes" className="shrink-0 flex items-center gap-1 text-sm font-bold text-clay hover:underline">
                  Review <ArrowRight size={13} />
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-amber/15 text-amber flex items-center justify-center">
                  <AlertTriangle size={22} />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-bark">{missedAnswers.length}</p>
                  <p className="text-sm font-bold text-bark-light">missed answer{missedAnswers.length !== 1 && 's'} waiting for review</p>
                </div>
              </div>
              <Link
                to="/mistakes"
                className="mt-4 flex items-center justify-center gap-1.5 px-4 py-2.5 bg-amber/15 text-amber font-bold rounded-lg bounce-hover"
              >
                Review now <ArrowRight size={14} />
              </Link>
              {missedTags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {missedTags.map((tag) => <TagBadge key={tag} tag={tag} />)}
                </div>
              )}
              </div>
          )}
        </div>
      )}

      <h2 className="text-xl font-extrabold text-bark mb-4">Your Quizzes</h2>
      {quizzes.length === 0 ? (
        <div className="text-center py-16 bg-surface rounded-xl border-2 border-dashed border-sand-dark">
          <BookOpen size={48} className="mx-auto text-bark-light/60 mb-4 animate-float" />
          <p className="text-lg font-extrabold text-bark-light mb-1">No quizzes yet</p>
          <p className="text-sm font-medium text-bark-light/60">Create your first quiz to get started!</p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {quizzes.map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} onDelete={() => deleteQuiz(quiz.id)} />
          ))}
        </div>
      )}
    </div>
  )
}

export default DashboardPage
