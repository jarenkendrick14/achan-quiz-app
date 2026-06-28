import { Trash2, CircleDot, ToggleLeft, PenLine } from 'lucide-react'
import { Question, QuestionType } from '../types'
import TagInput from './TagInput'

interface QuestionFormProps {
  question: Question
  index: number
  onChange: (updated: Question) => void
  onDelete: () => void
}

const typeIcons = {
  'multiple-choice': CircleDot,
  'true-false': ToggleLeft,
  'fill-blank': PenLine,
}

function QuestionForm({ question, index, onChange, onDelete }: QuestionFormProps) {
  function updateField(field: string, value: unknown) {
    onChange({ ...question, [field]: value })
  }

  function handleTypeChange(newType: QuestionType) {
    if (newType === 'true-false') {
      onChange({ ...question, type: newType, options: ['True', 'False'], correctAnswer: 0 })
    } else if (newType === 'fill-blank') {
      onChange({ ...question, type: newType, options: null, correctAnswer: '' })
    } else {
      onChange({ ...question, type: newType, options: ['', '', '', ''], correctAnswer: 0 })
    }
  }

  function updateOption(optionIndex: number, value: string) {
    if (!question.options) return
    const newOptions = [...question.options]
    newOptions[optionIndex] = value
    onChange({ ...question, options: newOptions })
  }

  const Icon = typeIcons[question.type]

  return (
    <div className="bg-surface border border-sand-dark/60 rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="flex items-center gap-2 font-extrabold text-bark">
          <Icon size={16} className="text-clay" />
          Question {index + 1}
        </h3>
        <button
          type="button"
          onClick={onDelete}
          className="text-ember/50 hover:text-ember transition-colors bounce-hover"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-bold text-bark-light mb-1">Type</label>
        <select
          value={question.type}
          onChange={(e) => handleTypeChange(e.target.value as QuestionType)}
          className="w-full px-3 py-2.5 border-2 border-sand-dark rounded-lg text-sm font-medium focus:outline-none focus:border-clay transition-all bg-surface"
        >
          <option value="multiple-choice">Multiple Choice</option>
          <option value="true-false">True / False</option>
          <option value="fill-blank">Fill in the Blank</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-bold text-bark-light mb-1">Question</label>
        <textarea
          value={question.text}
          onChange={(e) => updateField('text', e.target.value)}
          placeholder="Enter your question..."
          rows={2}
          className="w-full px-3 py-2.5 border-2 border-sand-dark rounded-lg text-sm font-medium focus:outline-none focus:border-clay transition-all resize-none"
        />
      </div>

      {question.type === 'multiple-choice' && question.options && (
        <div className="mb-4">
          <label className="block text-sm font-bold text-bark-light mb-2">Options</label>
          {question.options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2 mb-2">
              <input
                type="radio"
                name={`correct-${question.id}`}
                checked={question.correctAnswer === i}
                onChange={() => updateField('correctAnswer', i)}
                className="accent-moss w-4 h-4"
              />
              <input
                type="text"
                value={opt}
                onChange={(e) => updateOption(i, e.target.value)}
                placeholder={`Option ${String.fromCharCode(65 + i)}`}
                className="flex-1 px-3 py-2 border-2 border-sand-dark rounded-lg text-sm font-medium focus:outline-none focus:border-clay transition-all"
              />
            </div>
          ))}
          <p className="text-xs font-bold text-bark-light/70">Select the correct answer</p>
        </div>
      )}

      {question.type === 'true-false' && (
        <div className="mb-4">
          <label className="block text-sm font-bold text-bark-light mb-2">Correct Answer</label>
          <div className="flex gap-3">
            {['True', 'False'].map((val, i) => (
              <label key={val} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 cursor-pointer transition-all font-bold text-sm bounce-hover
                ${question.correctAnswer === i
                  ? 'border-moss bg-moss/10 text-moss-dark'
                  : 'border-sand-dark text-bark-light hover:border-clay/40'
                }`}>
                <input
                  type="radio"
                  checked={question.correctAnswer === i}
                  onChange={() => updateField('correctAnswer', i)}
                  className="accent-moss"
                />
                {val}
              </label>
            ))}
          </div>
        </div>
      )}

      {question.type === 'fill-blank' && (
        <div className="mb-4">
          <label className="block text-sm font-bold text-bark-light mb-1">Correct Answer</label>
          <input
            type="text"
            value={question.correctAnswer as string}
            onChange={(e) => updateField('correctAnswer', e.target.value)}
            placeholder="The correct answer..."
            className="w-full px-3 py-2.5 border-2 border-sand-dark rounded-lg text-sm font-medium focus:outline-none focus:border-clay transition-all"
          />
          <p className="text-xs font-bold text-bark-light/70 mt-1">Case-insensitive comparison</p>
        </div>
      )}

      <div>
        <label className="block text-sm font-bold text-bark-light mb-1">Tags</label>
        <TagInput tags={question.tags} onChange={(newTags) => updateField('tags', newTags)} />
      </div>
    </div>
  )
}

export default QuestionForm
