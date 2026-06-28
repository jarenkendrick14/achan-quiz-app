import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Eye, PenLine, XCircle } from 'lucide-react'
import useQuizzes from '../hooks/useQuizzes'
import useResults from '../hooks/useResults'
import { generateId } from '../data/storage'
import TagBadge from '../components/TagBadge'
import type { Question, QuizAttempt } from '../types'

type RecallItem = {
  quizId: string
  quizTitle: string
  question: Question
  priority: number
}

function correctAnswerText(question: Question): string {
  if (question.options && typeof question.correctAnswer === 'number') {
    return question.options[question.correctAnswer] ?? String(question.correctAnswer)
  }
  return String(question.correctAnswer)
}

function ActiveRecallPage() {
  const { quizzes } = useQuizzes()
  const { results, addResult } = useResults()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [attempt, setAttempt] = useState('')
  const [revealed, setRevealed] = useState(false)
  const [completed, setCompleted] = useState(0)

  // Put previously missed questions first so recall practice follows the learning loop.
  const queue = useMemo<RecallItem[]>(() => {
    const missedCounts = new Map<string, number>()
    for (const result of results) {
      for (const answer of result.answers) {
        if (!answer.correct) {
          const key = `${result.quizId}:${answer.questionId}`
          missedCounts.set(key, (missedCounts.get(key) ?? 0) + 1)
        }
      }
    }

    return quizzes
      .flatMap((quiz) =>
        quiz.questions.map((question) => {
          const key = `${quiz.id}:${question.id}`
          return {
            quizId: quiz.id,
            quizTitle: quiz.title,
            question,
            priority: missedCounts.get(key) ?? 0,
          }
        })
      )
      .sort((a, b) => b.priority - a.priority || a.quizTitle.localeCompare(b.quizTitle))
  }, [quizzes, results])

  const current = queue[currentIndex]

  function saveGrade(grade: 'got-it' | 'almost' | 'missed') {
    if (!current) return

    const correct = grade === 'got-it'
    // Store each self-graded recall card as a tiny result so Progress and Mistakes update automatically.
    const result: QuizAttempt = {
      id: generateId(),
      quizId: current.quizId,
      quizTitle: current.quizTitle,
      answers: [
        {
          questionId: current.question.id,
          userAnswer: attempt.trim() || (grade === 'got-it' ? 'Self-graded correct' : 'Self-graded miss'),
          correct,
          tags: current.question.tags,
        },
      ],
      score: correct ? 1 : 0,
      total: 1,
      percentage: correct ? 100 : 0,
      completedAt: new Date().toISOString(),
    }

    addResult(result)
    setCompleted((count) => count + 1)
    setAttempt('')
    setRevealed(false)
    setCurrentIndex((index) => (index + 1) % queue.length)
  }

  if (queue.length === 0) {
    return (
      <div className="text-center py-16 bg-surface rounded-xl border-2 border-dashed border-sand-dark">
        <PenLine size={48} className="mx-auto text-bark-light/70 mb-4 animate-float" />
        <p className="text-lg font-extrabold text-bark-light mb-1">No recall cards yet</p>
        <p className="text-sm font-medium text-bark-light/70 mb-4">Create a quiz to start active recall practice.</p>
        <Link to="/create" className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-clay text-white font-bold rounded-lg bounce-hover shadow-md">
          Create Quiz <ArrowRight size={15} />
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-bark mb-2">Active Recall</h1>
        <p className="text-bark-light font-semibold">Answer from memory first, then reveal and self-grade</p>
      </div>

      <section className="bg-surface border border-sand-dark/60 rounded-xl p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3 mb-5">
          <div>
            <p className="text-xs font-extrabold uppercase text-clay mb-1">{current.quizTitle}</p>
            <h2 className="text-xl font-extrabold text-bark">{current.question.text}</h2>
          </div>
          <span className="shrink-0 text-xs font-bold bg-sand text-bark-light px-2.5 py-1 rounded-md">
            {currentIndex + 1}/{queue.length}
          </span>
        </div>

        {current.question.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {current.question.tags.map((tag) => <TagBadge key={tag} tag={tag} />)}
          </div>
        )}

        <textarea
          value={attempt}
          onChange={(e) => setAttempt(e.target.value)}
          placeholder="Type what you remember, or answer out loud before revealing."
          rows={4}
          className="w-full px-3 py-2.5 border-2 border-sand-dark rounded-lg text-sm font-medium focus:outline-none focus:border-clay transition-all resize-none mb-4"
        />

        {!revealed ? (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-clay text-white font-bold rounded-lg bounce-hover shadow-md"
          >
            <Eye size={17} /> Reveal Answer
          </button>
        ) : (
          <div className="space-y-4">
            <div className="bg-sand rounded-xl p-4">
              <p className="text-xs font-bold text-bark-light mb-1">Correct answer</p>
              <p className="text-lg font-extrabold text-moss">{correctAnswerText(current.question)}</p>
              {current.question.options && (
                <div className="mt-3 grid gap-2">
                  {current.question.options.map((option, index) => (
                    <div
                      key={`${option}-${index}`}
                      className={`px-3 py-2 rounded-lg text-sm font-bold ${
                        index === current.question.correctAnswer ? 'bg-moss/15 text-moss-dark' : 'bg-surface text-bark-light'
                      }`}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => saveGrade('got-it')}
                className="flex items-center justify-center gap-1.5 px-4 py-3 bg-moss text-white font-bold rounded-lg bounce-hover shadow-sm"
              >
                <CheckCircle2 size={16} /> Got it
              </button>
              <button
                type="button"
                onClick={() => saveGrade('almost')}
                className="flex items-center justify-center gap-1.5 px-4 py-3 bg-amber/15 text-amber font-bold rounded-lg bounce-hover"
              >
                Almost
              </button>
              <button
                type="button"
                onClick={() => saveGrade('missed')}
                className="flex items-center justify-center gap-1.5 px-4 py-3 bg-ember/10 text-ember font-bold rounded-lg bounce-hover"
              >
                <XCircle size={16} /> Missed
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="text-center text-xs font-bold text-bark-light mt-4">
        {completed} reviewed this session. Misses and almosts are added to your notebook.
      </p>
    </div>
  )
}

export default ActiveRecallPage
