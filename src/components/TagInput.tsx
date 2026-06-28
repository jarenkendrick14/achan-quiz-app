import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import TagBadge from './TagBadge'

interface TagInputProps {
  tags: string[]
  onChange: (tags: string[]) => void
}

function TagInput({ tags, onChange }: TagInputProps) {
  const [input, setInput] = useState('')

  function addTag() {
    const tag = input.trim().toLowerCase()
    if (tag && !tags.includes(tag)) {
      onChange([...tags, tag])
    }
    setInput('')
  }

  function removeTag(tagToRemove: string) {
    onChange(tags.filter((t) => t !== tagToRemove))
  }

  return (
    <div>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
          placeholder="Add a tag..."
          className="flex-1 px-3 py-2 border-2 border-sand-dark rounded-lg text-sm font-medium focus:outline-none focus:border-clay transition-all bg-surface"
        />
        <button
          type="button"
          onClick={addTag}
          className="flex items-center gap-1 px-3 py-2 bg-sand text-bark-light text-sm font-bold rounded-lg bounce-hover"
        >
          <Plus size={14} /> Add
        </button>
      </div>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {tags.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-0.5">
              <TagBadge tag={tag} />
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className="text-ember/50 hover:text-ember transition-colors"
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default TagInput
