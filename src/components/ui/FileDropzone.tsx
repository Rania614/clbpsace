import { CircleArrowUp, X } from 'lucide-react'
import { useId, useState, type DragEvent } from 'react'
import { cn } from '@/lib/cn'
import { FileTypeIcon } from '../FileTypeIcon'

interface FileDropzoneProps {
  label: string
  files: File[]
  onChange: (files: File[]) => void
  maxSizeMb?: number
}

export function FileDropzone({ label, files, onChange, maxSizeMb = 20 }: FileDropzoneProps) {
  const inputId = useId()
  const [isDragging, setIsDragging] = useState(false)
  const [rejected, setRejected] = useState<string[]>([])

  const addFiles = (incoming: FileList | null) => {
    if (!incoming) return
    const maxBytes = maxSizeMb * 1024 * 1024
    const accepted = [...incoming].filter((file) => file.size <= maxBytes)
    setRejected([...incoming].filter((file) => file.size > maxBytes).map((file) => file.name))
    onChange([...files, ...accepted])
  }

  const handleDrop = (event: DragEvent) => {
    event.preventDefault()
    setIsDragging(false)
    addFiles(event.dataTransfer.files)
  }

  return (
    <div>
      <p className="text-subtle mb-3 text-xs font-medium">{label}</p>
      <label
        htmlFor={inputId}
        onDragOver={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'text-subtle flex min-h-28 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed text-xs transition-colors',
          isDragging ? 'border-primary-500 bg-primary-50' : 'border-line-strong hover:bg-canvas',
        )}
      >
        <CircleArrowUp className="size-4" />
        Drag and drop files or click to upload
        <input
          id={inputId}
          type="file"
          multiple
          className="sr-only"
          onChange={(event) => {
            addFiles(event.target.files)
            event.target.value = ''
          }}
        />
      </label>

      {rejected.length > 0 && (
        <p className="text-danger-500 mt-2 text-xs">
          Larger than {maxSizeMb} MB and skipped: {rejected.join(', ')}
        </p>
      )}

      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${file.lastModified}`}
              className="bg-canvas flex items-center gap-2 rounded-lg px-3 py-2 text-sm"
            >
              <FileTypeIcon fileName={file.name} className="size-5" />
              <span className="text-heading min-w-0 flex-1 truncate">{file.name}</span>
              <button
                type="button"
                onClick={() => onChange(files.filter((_, fileIndex) => fileIndex !== index))}
                aria-label={`Remove ${file.name}`}
                className="text-subtle hover:text-danger-500"
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
