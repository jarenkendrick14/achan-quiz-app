import { useEffect, useState } from 'react'
import { MistakeNote } from '../types'
import { loadFromStorage, saveToStorage, MISTAKE_NOTES_KEY } from '../data/storage'

function useMistakeNotes() {
  const [notes, setNotes] = useState<MistakeNote[]>(() => {
    return loadFromStorage<MistakeNote>(MISTAKE_NOTES_KEY)
  })

  useEffect(() => {
    saveToStorage(MISTAKE_NOTES_KEY, notes)
  }, [notes])

  function getNote(id: string): MistakeNote | undefined {
    return notes.find((note) => note.id === id)
  }

  function updateNote(id: string, noteText: string) {
    setNotes((current) => {
      const existing = current.find((note) => note.id === id)
      if (existing) {
        return current.map((note) =>
          note.id === id ? { ...note, note: noteText, updatedAt: new Date().toISOString() } : note
        )
      }

      return [
        ...current,
        { id, note: noteText, reviewed: false, updatedAt: new Date().toISOString() },
      ]
    })
  }

  function toggleReviewed(id: string) {
    setNotes((current) => {
      const existing = current.find((note) => note.id === id)
      if (existing) {
        return current.map((note) =>
          note.id === id
            ? { ...note, reviewed: !note.reviewed, updatedAt: new Date().toISOString() }
            : note
        )
      }

      return [
        ...current,
        { id, note: '', reviewed: true, updatedAt: new Date().toISOString() },
      ]
    })
  }

  return { notes, getNote, updateNote, toggleReviewed }
}

export default useMistakeNotes
