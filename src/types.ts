// All the data shapes (types) used across the app.
// TypeScript interfaces define what properties an object must have.

// The 3 question formats our app supports
export type QuestionType = 'multiple-choice' | 'true-false' | 'fill-blank'

// A single question inside a quiz
export interface Question {
  id: string
  type: QuestionType
  text: string                      // the question text
  options: string[] | null          // answer choices (null for fill-blank since user types)
  correctAnswer: number | string    // index for MC/TF, string for fill-blank
  tags: string[]                    // topics like ["math", "algebra"] for weak spot tracking
}

// A complete quiz
export interface Quiz {
  id: string
  title: string
  description: string
  category: string                  // any label: "technical", "history", etc.
  questions: Question[]
  createdAt: string
}

// One answer the user gave during a quiz attempt
export interface AnswerRecord {
  questionId: string
  userAnswer: number | string       // what the user picked/typed
  correct: boolean                  // did they get it right?
  tags: string[]                    // copied from the question for weak spot tracking
}

// A completed quiz attempt (the "receipt" after finishing a quiz)
export interface QuizAttempt {
  id: string
  quizId: string
  quizTitle: string
  answers: AnswerRecord[]
  score: number                     // how many correct
  total: number                     // total questions
  percentage: number                // score / total * 100
  completedAt: string
}

// Stats for one tag, used for topic accuracy and progress tracking
export interface TagStat {
  tag: string
  totalAnswered: number
  totalCorrect: number
  accuracy: number                  // percentage (0-100)
}

// Personal notes attached to a missed question
export interface MistakeNote {
  id: string                         // quizId:questionId
  note: string
  reviewed: boolean
  updatedAt: string
}
