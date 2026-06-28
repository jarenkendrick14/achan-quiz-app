import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Play, Pencil, Trash2, FileText, X } from 'lucide-react'
import { Quiz } from '../types'
import TagBadge from './TagBadge'

interface QuizCardProps {
  quiz: Quiz
  onDelete: () => void
}

function QuizCard({ quiz, onDelete }: QuizCardProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const allTags = [...new Set(quiz.questions.flatMap((q) => q.tags))]

  return (
    <div className="bg-surface rounded-xl border border-sand-dark/60 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="min-w-0 text-lg font-extrabold text-bark break-words">{quiz.title}</h3>
        <span className="shrink-0 text-xs font-bold bg-sand text-bark-light px-2.5 py-1 rounded-md">
          {quiz.category}
        </span>
      </div>

      <p className="text-sm text-bark-light font-medium mb-3 break-words">{quiz.description}</p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {allTags.map((tag) => <TagBadge key={tag} tag={tag} />)}
      </div>

      <div className="flex flex-col gap-3 pt-3 border-t border-sand-dark/40 sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-1.5 text-sm font-bold text-bark-light">
          <FileText size={14} />
          {quiz.questions.length} question{quiz.questions.length !== 1 && 's'}
        </span>

        <div className="grid grid-cols-[1fr_auto_auto] gap-2 sm:flex">
          <Link
            to={`/quiz/${quiz.id}`}
            className="flex items-center justify-center gap-1.5 px-3.5 py-2 bg-moss text-white text-sm font-bold rounded-lg bounce-hover shadow-sm"
          >
            <Play size={14} fill="white" /> Take
          </Link>
          <Link
            to={`/edit/${quiz.id}`}
            className="flex items-center gap-1.5 px-3 py-2 bg-sand text-bark-light text-sm font-bold rounded-lg bounce-hover"
          >
            <Pencil size={14} />
          </Link>
          <button
            onClick={() => setConfirmingDelete(true)}
            className="flex items-center gap-1.5 px-3 py-2 bg-ember/10 text-ember text-sm font-bold rounded-lg bounce-hover"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {confirmingDelete && (
        <div className="mt-3 rounded-lg border border-ember/25 bg-ember/10 p-3">
          <p className="text-sm font-bold text-ember mb-2">Delete this quiz?</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setConfirmingDelete(false)}
              className="flex items-center justify-center gap-1.5 px-3 py-2 bg-surface text-bark text-sm font-bold rounded-lg bounce-hover"
            >
              <X size={14} /> Keep
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="flex items-center justify-center gap-1.5 px-3 py-2 bg-ember text-white text-sm font-bold rounded-lg bounce-hover"
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default QuizCard
