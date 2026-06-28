import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Question } from '../types'

interface QuestionDisplayProps {
  question: Question
  onAnswer: (answer: number | string) => void
}

function QuestionDisplay({ question, onAnswer }: QuestionDisplayProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [textAnswer, setTextAnswer] = useState('')

  function handleSubmit() {
    if (question.type === 'fill-blank') {
      if (!textAnswer.trim()) return
      onAnswer(textAnswer)
      setTextAnswer('')
    } else {
      if (selected === null) return
      onAnswer(selected)
      setSelected(null)
    }
  }

  const letters = ['A', 'B', 'C', 'D']

  return (
    <div>
      <h2 className="text-lg font-extrabold text-bark mb-5">{question.text}</h2>

      {(question.type === 'multiple-choice' || question.type === 'true-false') && question.options && (
        <div className="space-y-2.5 mb-5">
          {question.options.map((option, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`w-full text-left px-4 py-3.5 rounded-xl border-2 transition-all duration-200 font-medium text-sm bounce-hover
                ${selected === i
                  ? 'border-clay bg-clay/10 text-bark shadow-sm'
                  : 'border-sand-dark text-bark-light hover:border-clay/40'
                }`}
            >
              <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full mr-3 text-xs font-extrabold transition-colors
                ${selected === i
                  ? 'bg-clay text-white'
                  : 'bg-sand text-bark-light'
                }`}>
                {letters[i]}
              </span>
              {option}
            </button>
          ))}
        </div>
      )}

      {question.type === 'fill-blank' && (
        <div className="mb-5">
          <input
            type="text"
            value={textAnswer}
            onChange={(e) => setTextAnswer(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="Type your answer..."
            className="w-full px-4 py-3.5 border-2 border-sand-dark rounded-xl text-sm font-medium focus:outline-none focus:border-clay transition-all bg-surface text-bark"
          />
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={question.type === 'fill-blank' ? !textAnswer.trim() : selected === null}
        className="flex items-center gap-2 px-6 py-3 bg-clay text-white font-bold rounded-xl bounce-hover shadow-md disabled:opacity-30 disabled:cursor-not-allowed"
      >
        Next <ArrowRight size={16} />
      </button>
    </div>
  )
}

export default QuestionDisplay
