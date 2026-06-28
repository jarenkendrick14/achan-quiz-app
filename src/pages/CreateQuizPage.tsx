import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Plus, Save, Rocket, X } from 'lucide-react'
import { Question } from '../types'
import { generateId } from '../data/storage'
import useQuizzes from '../hooks/useQuizzes'
import QuestionForm from '../components/QuestionForm'

function CreateQuizPage() {
  const { quizId } = useParams()
  const navigate = useNavigate()
  const { addQuiz, updateQuiz, getQuiz } = useQuizzes()
  const isEditing = !!quizId

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [questions, setQuestions] = useState<Question[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (quizId) {
      const quiz = getQuiz(quizId)
      if (quiz) {
        setTitle(quiz.title)
        setDescription(quiz.description)
        setCategory(quiz.category)
        setQuestions(quiz.questions)
      }
    }
  }, [quizId])

  function createBlankQuestion(): Question {
    return { id: generateId(), type: 'multiple-choice', text: '', options: ['', '', '', ''], correctAnswer: 0, tags: [] }
  }

  function addQuestion() { setQuestions([...questions, createBlankQuestion()]) }
  function updateQuestion(index: number, updated: Question) {
    const q = [...questions]; q[index] = updated; setQuestions(q)
  }
  function deleteQuestion(index: number) { setQuestions(questions.filter((_, i) => i !== index)) }

  function handleSave() {
    if (!title.trim()) { setError('Please enter a quiz title.'); return }
    if (questions.length === 0) { setError('Please add at least one question.'); return }
    setError('')
    if (isEditing && quizId) { updateQuiz(quizId, { title, description, category, questions }) }
    else { addQuiz({ title, description, category, questions }) }
    navigate('/')
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-bark mb-6">
        {isEditing ? 'Edit Quiz' : 'Create Quiz'}
      </h1>

      {error && (
        <div className="bg-ember/10 border border-ember/25 text-ember rounded-xl px-4 py-3 mb-5 text-sm font-bold">
          {error}
        </div>
      )}

      <div className="bg-surface border border-sand-dark/60 rounded-xl p-5 shadow-sm mb-6">
        <div className="mb-4">
          <label className="block text-sm font-bold text-bark-light mb-1">Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. JavaScript Basics"
            className="w-full px-4 py-3 border-2 border-sand-dark rounded-lg text-sm font-medium focus:outline-none focus:border-clay transition-all bg-surface text-bark" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-bold text-bark-light mb-1">Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)}
            placeholder="What is this quiz about?" rows={2}
            className="w-full px-4 py-3 border-2 border-sand-dark rounded-lg text-sm font-medium focus:outline-none focus:border-clay transition-all resize-none" />
        </div>
        <div>
          <label className="block text-sm font-bold text-bark-light mb-1">Category</label>
          <input type="text" value={category} onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. technical, math, history"
            className="w-full px-4 py-3 border-2 border-sand-dark rounded-lg text-sm font-medium focus:outline-none focus:border-clay transition-all bg-surface text-bark" />
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-bark mb-4">Questions ({questions.length})</h2>
        <div className="space-y-4">
          {questions.map((q, i) => (
            <QuestionForm key={q.id} question={q} index={i}
              onChange={(u) => updateQuestion(i, u)} onDelete={() => deleteQuestion(i)} />
          ))}
        </div>
        <button type="button" onClick={addQuestion}
          className="mt-4 w-full py-4 border-2 border-dashed border-sand-dark rounded-xl text-bark-light font-bold hover:border-clay hover:text-clay hover:bg-clay/5 transition-all bounce-hover flex items-center justify-center gap-2">
          <Plus size={18} /> Add Question
        </button>
      </div>

      <div className="flex gap-3">
        <button onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-clay text-white font-bold rounded-lg bounce-hover shadow-md">
          {isEditing ? <><Save size={16} /> Save Changes</> : <><Rocket size={16} /> Create Quiz</>}
        </button>
        <button onClick={() => navigate('/')}
          className="flex items-center gap-2 px-5 py-3 bg-sand text-bark font-bold rounded-lg bounce-hover">
          <X size={16} /> Cancel
        </button>
      </div>
    </div>
  )
}

export default CreateQuizPage
