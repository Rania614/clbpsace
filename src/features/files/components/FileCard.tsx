import { Download, Trash2 } from 'lucide-react'
import { FileTypeIcon } from '@/components/FileTypeIcon'
import { Spinner } from '@/components/ui/Spinner'
import { formatRelative } from '@/lib/format'
import type { FileItem } from '../types'

interface FileCardProps {
  file: FileItem
  isDownloading: boolean
  onDownload: () => void
  onDelete?: () => void
}

export function FileCard({ file, isDownloading, onDownload, onDelete }: FileCardProps) {
  return (
    <article className="bg-surface border-line-strong flex min-w-0 items-center gap-3 rounded-xl border p-3 sm:p-4">
      <FileTypeIcon fileName={file.name} mimeType={file.mimeType} className="size-9" />
      <div className="min-w-0 flex-1">
        <h3 className="text-heading truncate text-base" title={file.name}>
          {file.name}
        </h3>
        <p className="text-heading truncate text-xs">By {file.uploadedBy}</p>
        <p className="text-subtle truncate text-xs">
          {file.size} • {formatRelative(file.uploadedAt)}
        </p>
      </div>
      <div className="flex shrink-0 items-center">
        <button
          type="button"
          onClick={onDownload}
          disabled={isDownloading}
          aria-label={`Download ${file.name}`}
          className="text-heading hover:bg-canvas grid size-9 place-items-center rounded-full"
        >
          {isDownloading ? <Spinner className="size-4" /> : <Download className="size-5" />}
        </button>
        {onDelete && (
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Delete ${file.name}`}
            className="text-subtle hover:bg-danger-50 hover:text-danger-500 grid size-9 place-items-center rounded-full"
          >
            <Trash2 className="size-4" />
          </button>
        )}
      </div>
    </article>
  )
}
