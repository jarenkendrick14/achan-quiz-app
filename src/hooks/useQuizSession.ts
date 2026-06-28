// useQuizSession — manages the state of an active quiz attempt.
// Tracks which question you're on, what answers you've given,
// and computes your score when you finish.

import { useState } from 'react'
import { Quiz, AnswerRecord, QuizAttempt } from '../types'
import { generateId } from '../data/storage'

function useQuizSession(quiz: Quiz) {
  // Which question index we're currently on
  const [currentIndex, setCurrentIndex] = useState(0)
  // All the answers given so far
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  // Whether the quiz is done
  const [isFinished, setIsFinished] = useState(false)

  // The current question object
  const currentQuestion = quiz.questions[currentIndex]
  // Progress info for the UI
  const progress = { current: currentIndex + 1, total: quiz.questions.length }

  // Submit an answer for the current question and move to the next
  function submitAnswer(userAnswer: number | string) {
    const question = quiz.questions[currentIndex]

    // Check if the answer is correct
    let correct = false
    if (question.type === 'fill-blank') {
      // For fill-blank, compare case-insensitive and trimmed
      correct = String(userAnswer).trim().toLowerCase() === String(question.correctAnswer).trim().toLowerCase()
    } else {
      // For MC and T/F, compare the index directly
      correct = userAnswer === question.correctAnswer
    }

    // Record this answer
    const record: AnswerRecord = {
      questionId: question.id,
      userAnswer,
      correct,
      tags: question.tags,
    }
    const newAnswers = [...answers, record]
    setAnswers(newAnswers)

    // Move to next question or finish
    if (currentIndex + 1 < quiz.questions.length) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setIsFinished(true)
    }
  }

  // Build the final result object after finishing
  function getResults(): QuizAttempt {
    const score = answers.filter((a) => a.correct).length
    const total = quiz.questions.length
    return {
      id: generateId(),
      quizId: quiz.id,
      quizTitle: quiz.title,
      answers,
      score,
      total,
      percentage: Math.round((score / total) * 100),
      completedAt: new Date().toISOString(),
    }
  }

  // Reset to start over
  function reset() {
    setCurrentIndex(0)
    setAnswers([])
    setIsFinished(false)
  }

  return { currentQuestion, progress, answers, isFinished, submitAnswer, getResults, reset }
}

export default useQuizSession
