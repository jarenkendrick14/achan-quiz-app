import { useRef, useState } from 'react'
import { Download, Upload } from 'lucide-react'
import { downloadAsJson, readJsonFile } from '../data/storage'

interface ImportExportBarProps {
  data: unknown
  filename: string
  onImport: (imported: any) => number
  label: string
}

function ImportExportBar({ data, filename, onImport, label }: ImportExportBarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  // Inline status keeps import/export feedback inside the PWA instead of using browser popups.
  const [status, setStatus] = useState<{ kind: 'success' | 'error'; message: string } | null>(null)

  function handleExport() {
    downloadAsJson(data, filename)
    setStatus({ kind: 'success', message: `Exported ${filename}.` })
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const parsed = await readJsonFile<any[]>(file)
      if (!Array.isArray(parsed)) {
        setStatus({ kind: 'error', message: 'Invalid file format. Expected a JSON array.' })
        return
      }

      const count = onImport(parsed)
      setStatus({ kind: 'success', message: `Imported ${count} new ${label}.` })
    } catch {
      setStatus({ kind: 'error', message: 'Failed to read file.' })
    }

    e.target.value = ''
  }

  return (
    <>
      <button
        onClick={handleExport}
        className="flex items-center justify-center gap-1.5 px-3 py-2 bg-sand text-bark-light text-sm font-bold rounded-lg bounce-hover"
      >
        <Download size={14} /> Export
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileSelect}
        className="hidden"
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        className="flex items-center justify-center gap-1.5 px-3 py-2 bg-sand text-bark-light text-sm font-bold rounded-lg bounce-hover"
      >
        <Upload size={14} /> Import
      </button>
      {status && (
        <p className={`col-span-2 text-center text-xs font-bold ${status.kind === 'success' ? 'text-moss' : 'text-ember'}`}>
          {status.message}
        </p>
      )}
    </>
  )
}

export default ImportExportBar
