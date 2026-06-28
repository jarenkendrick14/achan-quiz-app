// useQuizzes — the main hook for managing quizzes.
// Handles creating, updating, deleting, and importing/exporting quizzes.
// Stores everything in localStorage so it persists between browser sessions.

import { useState, useEffect } from 'react'
import { Quiz } from '../types'
import { loadFromStorage, saveToStorage, generateId, QUIZZES_KEY } from '../data/storage'
import { sampleQuiz } from '../data/sampleQuiz'

function useQuizzes() {
  // Load quizzes from localStorage on first render.
  // If localStorage is empty (first visit), load the sample quiz.
  const [quizzes, setQuizzes] = useState<Quiz[]>(() => {
    const stored = loadFromStorage<Quiz>(QUIZZES_KEY)
    return stored.length > 0 ? stored : [sampleQuiz]
  })

  // Every time quizzes changes, save to localStorage
  useEffect(() => {
    saveToStorage(QUIZZES_KEY, quizzes)
  }, [quizzes])

  // Add a new quiz — generates an ID and timestamp automatically
  function addQuiz(quiz: Omit<Quiz, 'id' | 'createdAt'>) {
    const newQuiz: Quiz = {
      ...quiz,
      id: generateId(),
      createdAt: new Date().toISOString(),
    }
    setQuizzes([...quizzes, newQuiz])
    return newQuiz
  }

  // Update an existing quiz by ID
  function updateQuiz(quizId: string, updated: Partial<Quiz>) {
    setQuizzes(quizzes.map((q) =>
      q.id === quizId ? { ...q, ...updated } : q
    ))
  }

  // Delete a quiz by ID
  function deleteQuiz(quizId: string) {
    setQuizzes(quizzes.filter((q) => q.id !== quizId))
  }

  // Find one quiz by ID
  function getQuiz(quizId: string): Quiz | undefined {
    return quizzes.find((q) => q.id === quizId)
  }

  // Import quizzes from a JSON array — skips duplicates by ID
  function importQuizzes(imported: Quiz[]) {
    const existingIds = new Set(quizzes.map((q) => q.id))
    const newQuizzes = imported.filter((q) => !existingIds.has(q.id))
    setQuizzes([...quizzes, ...newQuizzes])
    return newQuizzes.length
  }

  return { quizzes, addQuiz, updateQuiz, deleteQuiz, getQuiz, importQuizzes }
}

export default useQuizzes
