const styles = [
  'bg-clay/15 text-clay-dark border-clay/25',
  'bg-moss/15 text-moss-dark border-moss/25',
  'bg-sky/15 text-sky border-sky/25',
  'bg-amber/15 text-amber border-amber/25',
  'bg-terracotta/15 text-terracotta border-terracotta/25',
  'bg-bark/10 text-bark-light border-bark/15',
]

function TagBadge({ tag }: { tag: string }) {
  const index = tag.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % styles.length

  return (
    <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded-md border ${styles[index]}`}>
      {tag}
    </span>
  )
}

export default TagBadge
