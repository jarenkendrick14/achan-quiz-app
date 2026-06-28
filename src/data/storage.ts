// Storage utilities — handles saving/loading data from localStorage
// and importing/exporting JSON files.

// Keys used in localStorage to store our data
const QUIZZES_KEY = 'quizmaker_quizzes'
const RESULTS_KEY = 'quizmaker_results'
const MISTAKE_NOTES_KEY = 'quizmaker_mistake_notes'

// Load an array from localStorage by key
// The <T> is a "generic" — it means this function works with any type
export function loadFromStorage<T>(key: string): T[] {
  try {
    const data = localStorage.getItem(key)
    // If data exists, parse the JSON string back into an array. Otherwise return empty array.
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

// Save an array to localStorage by key
export function saveToStorage<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data))
}

// Generate a unique ID for quizzes, questions, and attempts
export function generateId(): string {
  return Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7)
}

// Trigger a file download in the browser with JSON data
export function downloadAsJson(data: unknown, filename: string): void {
  // Create a "blob" (binary large object) from the JSON string
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  // Create a temporary URL for the blob
  const url = URL.createObjectURL(blob)
  // Create a hidden <a> tag, set its href to the blob URL, and click it
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  // Clean up the temporary URL
  URL.revokeObjectURL(url)
}

// Read a .json file that the user uploads and parse it
// Returns a Promise because file reading is asynchronous (takes time)
export function readJsonFile<T>(file: File): Promise<T> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        resolve(JSON.parse(reader.result as string))
      } catch {
        reject(new Error('Invalid JSON file'))
      }
    }
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsText(file)
  })
}

export { QUIZZES_KEY, RESULTS_KEY, MISTAKE_NOTES_KEY }
