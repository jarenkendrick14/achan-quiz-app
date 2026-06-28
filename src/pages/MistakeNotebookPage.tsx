import { AlertTriangle, CheckCircle2, ClipboardList } from 'lucide-react'
import useMistakeNotes from '../hooks/useMistakeNotes'
import useQuizzes from '../hooks/useQuizzes'
import useResults from '../hooks/useResults'
import TagBadge from '../components/TagBadge'
import type { Question } from '../types'

function answerText(question: Question | undefined, value: number | string): string {
  if (!question) return String(value)
  if (question.options && typeof value === 'number') return question.options[value] ?? String(value)
  return String(value)
}

function MistakeNotebookPage() {
  const { quizzes } = useQuizzes()
  const { results } = useResults()
  const { getNote, updateNote, toggleReviewed } = useMistakeNotes()
  const quizMap = new Map(quizzes.map((quiz) => [quiz.id, quiz]))

  const mistakes = results
    .flatMap((attempt) =>
      attempt.answers
        .filter((answer) => !answer.correct)
        .map((answer) => {
          const quiz = quizMap.get(attempt.quizId)
          const question = quiz?.questions.find((q) => q.id === answer.questionId)
          return {
            id: `${attempt.quizId}:${answer.questionId}`,
            quizTitle: attempt.quizTitle,
            question,
            questionText: question?.text ?? 'Question no longer exists in this quiz',
            userAnswer: answerText(question, answer.userAnswer),
            correctAnswer: question ? answerText(question, question.correctAnswer) : 'Unavailable',
            tags: answer.tags,
            missedAt: attempt.completedAt,
          }
        })
    )
    .reduce((grouped, mistake) => {
      const existing = grouped.get(mistake.id)
      if (!existing || new Date(mistake.missedAt) > new Date(existing.missedAt)) {
        grouped.set(mistake.id, {
          ...mistake,
          missedCount: (existing?.missedCount ?? 0) + 1,
        })
      } else {
        grouped.set(mistake.id, {
          ...existing,
          missedCount: existing.missedCount + 1,
        })
      }
      return grouped
    }, new Map<string, {
      id: string
      quizTitle: string
      question: Question | undefined
      questionText: string
      userAnswer: string
      correctAnswer: string
      tags: string[]
      missedAt: string
      missedCount: number
    }>())

  const sortedMistakes = [...mistakes.values()].sort((a, b) => {
    const aReviewed = getNote(a.id)?.reviewed ?? false
    const bReviewed = getNote(b.id)?.reviewed ?? false
    if (aReviewed !== bReviewed) return aReviewed ? 1 : -1
    return new Date(b.missedAt).getTime() - new Date(a.missedAt).getTime()
  })

  const openCount = sortedMistakes.filter((mistake) => !getNote(mistake.id)?.reviewed).length

  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-bark mb-2">Mistake Notebook</h1>
          <p className="text-bark-light font-semibold">Turn misses into targeted review notes</p>
        </div>
        {sortedMistakes.length > 0 && (
          <div className="bg-surface border border-sand-dark/60 rounded-xl px-4 py-3 text-right shadow-sm">
            <p className="text-2xl font-extrabold text-bark">{openCount}</p>
            <p className="text-xs font-bold text-bark-light">to review</p>
          </div>
        )}
      </div>

      {sortedMistakes.length === 0 ? (
        <div className="text-center py-16 bg-surface rounded-xl border-2 border-dashed border-sand-dark">
          <ClipboardList size={48} className="mx-auto text-bark-light/70 mb-4 animate-float" />
          <p className="text-lg font-extrabold text-bark-light mb-1">No mistakes logged yet</p>
          <p className="text-sm font-medium text-bark-light/70">Missed answers will show up here after a quiz.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedMistakes.map((mistake) => {
            const note = getNote(mistake.id)
            const reviewed = note?.reviewed ?? false

            return (
              <article key={mistake.id} className="bg-surface border border-sand-dark/60 rounded-xl p-5 shadow-sm">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="text-xs font-extrabold uppercase text-clay mb-1">{mistake.quizTitle}</p>
                    <h2 className="text-lg font-extrabold text-bark">{mistake.questionText}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleReviewed(mistake.id)}
                    className={`shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-bold bounce-hover ${
                      reviewed ? 'bg-moss/15 text-moss-dark' : 'bg-amber/15 text-amber'
                    }`}
                  >
                    {reviewed ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />}
                    {reviewed ? 'Reviewed' : 'Review'}
                  </button>
                </div>

                <div className="grid gap-3 md:grid-cols-2 mb-3">
                  <div className="bg-sand rounded-lg p-3">
                    <p className="text-xs font-bold text-bark-light mb-1">Your answer</p>
                    <p className="text-sm font-extrabold text-ember">{mistake.userAnswer}</p>
                  </div>
                  <div className="bg-sand rounded-lg p-3">
                    <p className="text-xs font-bold text-bark-light mb-1">Correct answer</p>
                    <p className="text-sm font-extrabold text-moss">{mistake.correctAnswer}</p>
                  </div>
                </div>

                <textarea
                  value={note?.note ?? ''}
                  onChange={(e) => updateNote(mistake.id, e.target.value)}
                  placeholder="Why did this miss happen? What clue should future-you remember?"
                  rows={3}
                  className="w-full px-3 py-2.5 border-2 border-sand-dark rounded-lg text-sm font-medium focus:outline-none focus:border-clay transition-all resize-none mb-3"
                />

                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-bark-light">
                  <span>Missed {mistake.missedCount} time{mistake.missedCount !== 1 && 's'}</span>
                  <span>Last missed {new Date(mistake.missedAt).toLocaleDateString()}</span>
                  {mistake.tags.map((tag) => <TagBadge key={tag} tag={tag} />)}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default MistakeNotebookPage
