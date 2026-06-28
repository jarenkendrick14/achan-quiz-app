// useResults — manages quiz attempt history.
// Saves and loads results from localStorage.
// Used by TakeQuizPage (to save) and ResultsPage (to display).

import { useState, useEffect } from 'react'
import { QuizAttempt } from '../types'
import { loadFromStorage, saveToStorage, RESULTS_KEY } from '../data/storage'

function useResults() {
  // Load results from localStorage on first render
  const [results, setResults] = useState<QuizAttempt[]>(() => {
    return loadFromStorage<QuizAttempt>(RESULTS_KEY)
  })

  // Save to localStorage whenever results change
  useEffect(() => {
    saveToStorage(RESULTS_KEY, results)
  }, [results])

  // Save a new quiz attempt
  function addResult(result: QuizAttempt) {
    setResults((current) => [...current, result])
  }

  // Find one result by ID
  function getResult(attemptId: string): QuizAttempt | undefined {
    return results.find((r) => r.id === attemptId)
  }

  // Get the N most recent results (sorted newest first)
  function getRecentResults(count: number): QuizAttempt[] {
    return [...results]
      .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
      .slice(0, count)
  }

  // Import results from JSON — skips duplicates
  function importResults(imported: QuizAttempt[]) {
    const existingIds = new Set(results.map((r) => r.id))
    const newResults = imported.filter((r) => !existingIds.has(r.id))
    setResults([...results, ...newResults])
    return newResults.length
  }

  return { results, addResult, getResult, getRecentResults, importResults }
}

export default useResults
