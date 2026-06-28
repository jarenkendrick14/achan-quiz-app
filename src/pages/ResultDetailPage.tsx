import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Check, X } from 'lucide-react'
import useResults from '../hooks/useResults'
import useQuizzes from '../hooks/useQuizzes'
import ScoreBar from '../components/ScoreBar'
import TagBadge from '../components/TagBadge'
import type { Question } from '../types'

function answerText(question: Question | undefined, value: number | string): string {
  if (question?.options && typeof value === 'number') {
    return question.options[value] ?? String(value)
  }
  return String(value)
}

function ResultDetailPage() {
  const { attemptId } = useParams()
  const { getResult } = useResults()
  const { getQuiz } = useQuizzes()
  const attempt = attemptId ? getResult(attemptId) : undefined

  if (!attempt) {
    return (
      <div className="text-center py-16">
        <p className="text-bark-light font-bold text-lg">Result not found</p>
        <Link to="/results" className="flex items-center gap-1 text-clay font-bold hover:underline mt-2 justify-center">
          <ArrowLeft size={14} /> Back to Results
        </Link>
      </div>
    )
  }

  const quiz = getQuiz(attempt.quizId)

  return (
    <div>
      <div className="mb-6">
        <Link to="/results" className="flex items-center gap-1 text-sm font-bold text-clay hover:underline mb-2 w-fit">
          <ArrowLeft size={14} /> Back to Results
        </Link>
        <h1 className="text-3xl font-extrabold text-bark">{attempt.quizTitle}</h1>
        <p className="text-sm font-bold text-bark-light">{new Date(attempt.completedAt).toLocaleString()}</p>
        <div className="mt-3 max-w-md">
          <ScoreBar percentage={attempt.percentage} label={`${attempt.score} / ${attempt.total} correct`} />
        </div>
      </div>

      <div className="space-y-3">
        {attempt.answers.map((answer, index) => {
          const question = quiz?.questions.find((q) => q.id === answer.questionId)
          return (
            <div key={answer.questionId}
              className={`bg-surface border-2 rounded-xl p-5 transition-all ${
                answer.correct ? 'border-moss/40' : 'border-ember/40'
              }`}>
              <div className="flex items-center gap-2 mb-2">
                {answer.correct ? (
                  <span className="flex items-center gap-1 text-sm font-extrabold text-moss">
                    <Check size={16} /> Correct
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-sm font-extrabold text-ember">
                    <X size={16} /> Wrong
                  </span>
                )}
                <span className="text-sm font-bold text-bark-light/70">Question {index + 1}</span>
              </div>

              {question && <p className="text-bark font-bold mb-3">{question.text}</p>}

              <div className="text-sm space-y-1">
                <p>
                  <span className="text-bark-light font-medium">Your answer: </span>
                  <span className={`font-bold ${answer.correct ? 'text-moss' : 'text-ember'}`}>
                    {answerText(question, answer.userAnswer)}
                  </span>
                </p>
                {!answer.correct && question && (
                  <p>
                    <span className="text-bark-light font-medium">Correct: </span>
                    <span className="font-bold text-moss">
                      {answerText(question, question.correctAnswer)}
                    </span>
                  </p>
                )}
              </div>

              {answer.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {answer.tags.map((tag) => <TagBadge key={tag} tag={tag} />)}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ResultDetailPage
