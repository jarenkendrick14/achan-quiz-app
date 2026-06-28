import { useMemo } from 'react'
import type { QuizAttempt, TagStat } from '../types'

function useTagStats(results: QuizAttempt[]) {
  const tagStats = useMemo(() => {
    const allAnswers = results.flatMap((result) => result.answers)
    const tagMap = new Map<string, { total: number; correct: number }>()

    for (const answer of allAnswers) {
      for (const tag of answer.tags) {
        const existing = tagMap.get(tag) || { total: 0, correct: 0 }
        existing.total += 1
        if (answer.correct) existing.correct += 1
        tagMap.set(tag, existing)
      }
    }

    const stats: TagStat[] = Array.from(tagMap.entries()).map(([tag, data]) => ({
      tag,
      totalAnswered: data.total,
      totalCorrect: data.correct,
      accuracy: Math.round((data.correct / data.total) * 100),
    }))

    return stats.sort((a, b) => a.accuracy - b.accuracy)
  }, [results])

  return { tagStats }
}

export default useTagStats
