import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Trophy, RotateCcw, Home, ClipboardList, ArrowLeft } from 'lucide-react'
import useQuizzes from '../hooks/useQuizzes'
import useQuizSession from '../hooks/useQuizSession'
import useResults from '../hooks/useResults'
import QuestionDisplay from '../components/QuestionDisplay'
import type { Quiz, QuizAttempt } from '../types'

function QuizRunner({ quiz }: { quiz: Quiz }) {
  const navigate = useNavigate()
  const { addResult } = useResults()
  const [finalResult, setFinalResult] = useState<QuizAttempt | null>(null)
  const { currentQuestion, progress, isFinished, submitAnswer, getResults, reset } = useQuizSession(quiz)

  function handleFinish() {
    const result = getResults()
    addResult(result)
    setFinalResult(result)
  }

  if (isFinished && finalResult) {
    return (
      <div className="max-w-lg mx-auto text-center py-12 animate-slide-up">
        <Trophy size={56} className="mx-auto text-amber mb-4 animate-float" />
        <h1 className="text-3xl font-extrabold text-bark mb-2">Quiz Complete!</h1>
        <p className="text-bark-light font-semibold mb-8">{quiz.title}</p>

        <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-4 border-sand-dark bg-surface shadow-lg mb-8">
          <div>
            <div className="text-3xl font-extrabold text-clay">{finalResult.percentage}%</div>
            <div className="text-sm font-bold text-bark-light">{finalResult.score}/{finalResult.total}</div>
          </div>
        </div>

        <div className="flex gap-3 justify-center">
          <Link to={`/results/${finalResult.id}`}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-clay text-white font-bold rounded-lg bounce-hover shadow-md">
            <ClipboardList size={16} /> Details
          </Link>
          <button onClick={() => { reset(); setFinalResult(null) }}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-sand text-bark font-bold rounded-lg bounce-hover">
            <RotateCcw size={16} /> Retry
          </button>
          <button onClick={() => navigate('/')}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-sand text-bark font-bold rounded-lg bounce-hover">
            <Home size={16} /> Home
          </button>
        </div>
      </div>
    )
  }

  if (isFinished) {
    return (
      <div className="max-w-lg mx-auto text-center py-16 animate-slide-up">
        <Trophy size={48} className="mx-auto text-amber mb-4 animate-float" />
        <h1 className="text-2xl font-extrabold text-bark mb-6">All done!</h1>
        <button onClick={handleFinish}
          className="flex items-center gap-2 px-8 py-3 bg-clay text-white font-bold rounded-xl bounce-hover shadow-md mx-auto">
          <ClipboardList size={16} /> See Results
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-xl font-extrabold text-bark mb-1">{quiz.title}</h1>
      <div className="mb-6">
        <div className="flex justify-between text-sm font-bold text-bark-light mb-2">
          <span>Question {progress.current} of {progress.total}</span>
          <span>{Math.round((progress.current / progress.total) * 100)}%</span>
        </div>
        <div className="w-full bg-sand rounded-full h-2.5 overflow-hidden">
          <div className="bg-clay h-2.5 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${(progress.current / progress.total) * 100}%` }} />
        </div>
      </div>

      <div className="bg-surface border border-sand-dark/60 rounded-xl p-6 shadow-sm animate-slide-up">
        <QuestionDisplay key={currentQuestion.id} question={currentQuestion} onAnswer={submitAnswer} />
      </div>
    </div>
  )
}

function TakeQuizPage() {
  const { quizId } = useParams()
  const { getQuiz } = useQuizzes()

  if (!quizId) return <p>No quiz ID provided.</p>

  const quiz = getQuiz(quizId)
  if (!quiz) {
    return (
      <div className="text-center py-16">
        <p className="text-bark-light font-bold text-lg">Quiz not found</p>
        <Link to="/" className="flex items-center gap-1 text-clay font-bold hover:underline mt-2 justify-center">
          <ArrowLeft size={14} /> Back to Dashboard
        </Link>
      </div>
    )
  }

  return <QuizRunner quiz={quiz} />
}

export default TakeQuizPage
