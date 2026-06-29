import { useRef, useState } from 'react'
import { Download, Upload, ClipboardPaste, X } from 'lucide-react'
import { downloadAsJson, readJsonFile } from '../data/storage'

interface ImportExportBarProps {
  data: unknown
  filename: string
  onImport: (imported: any) => number
  label: string
}

function ImportExportBar({ data, filename, onImport, label }: ImportExportBarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState<{ kind: 'success' | 'error'; message: string } | null>(null)
  const [showPaste, setShowPaste] = useState(false)
  const [pasteText, setPasteText] = useState('')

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

  function handlePasteImport() {
    if (!pasteText.trim()) return

    try {
      const parsed = JSON.parse(pasteText)
      if (!Array.isArray(parsed)) {
        setStatus({ kind: 'error', message: 'Invalid format. Expected a JSON array.' })
        return
      }
      const count = onImport(parsed)
      setStatus({ kind: 'success', message: `Imported ${count} new ${label}.` })
      setPasteText('')
      setShowPaste(false)
    } catch {
      setStatus({ kind: 'error', message: 'Invalid JSON. Check your syntax and try again.' })
    }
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
      <button
        onClick={() => { setShowPaste(!showPaste); setStatus(null) }}
        className="flex items-center justify-center gap-1.5 px-3 py-2 bg-sand text-bark-light text-sm font-bold rounded-lg bounce-hover"
      >
        <ClipboardPaste size={14} /> Paste
      </button>

      {status && (
        <p className={`col-span-full text-center text-xs font-bold ${status.kind === 'success' ? 'text-moss' : 'text-ember'}`}>
          {status.message}
        </p>
      )}

      {showPaste && (
        <div className="col-span-full mt-2 animate-slide-up">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-bold text-bark">Paste JSON</label>
            <button onClick={() => { setShowPaste(false); setPasteText('') }} className="text-bark-light hover:text-ember transition-colors">
              <X size={14} />
            </button>
          </div>
          <textarea
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            placeholder='Paste your JSON array here, e.g. [{"id": "...", "title": "...", ...}]'
            rows={5}
            className="w-full px-3 py-2.5 border-2 border-sand-dark rounded-lg text-sm font-medium font-mono focus:outline-none focus:border-clay transition-all bg-surface text-bark resize-y"
          />
          <button
            onClick={handlePasteImport}
            disabled={!pasteText.trim()}
            className="mt-2 flex items-center gap-1.5 px-4 py-2 bg-clay text-white text-sm font-bold rounded-lg bounce-hover shadow-sm disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Upload size={14} /> Import from Paste
          </button>
        </div>
      )}
    </>
  )
}

export default ImportExportBar
