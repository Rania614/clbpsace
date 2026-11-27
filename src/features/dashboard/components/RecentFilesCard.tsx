import { useMutation } from '@tanstack/react-query'
import { Download, FolderOpen } from 'lucide-react'
import { toast } from 'sonner'
import { FileTypeIcon } from '@/components/FileTypeIcon'
import { Card, CardHeader } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { Spinner } from '@/components/ui/Spinner'
import { downloadFile } from '@/lib/api/download'
import { getErrorMessage } from '@/lib/api/errors'
import { formatTimestamp } from '@/lib/format'
import type { RecentFile } from '../types'

export function RecentFilesCard({ files }: { files: RecentFile[] }) {
  const download = useMutation({
    mutationFn: (file: RecentFile) => downloadFile(`/files/${file.id}/download`, file.name),
    onError: (error) => toast.error(getErrorMessage(error)),
  })

  return (
    <Card>
      <CardHeader title="Recent Files" />
      {files.length === 0 ? (
        <EmptyState icon={<FolderOpen />} title="No files uploaded yet" />
      ) : (
        <ul className="divide-line -my-2 divide-y">
          {files.slice(0, 3).map((file) => {
            const isDownloading = download.isPending && download.variables?.id === file.id
            return (
              <li key={file.id} className="flex items-center gap-3 py-3">
                <FileTypeIcon fileName={file.name} />
                <div className="min-w-0 flex-1">
                  <p className="text-heading truncate text-sm">{file.name}</p>
                  <p className="text-subtle truncate text-xs">
                    By {file.uploadedBy} • {formatTimestamp(file.uploadedAt)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => download.mutate(file)}
                  disabled={isDownloading}
                  aria-label={`Download ${file.name}`}
                  className="text-subtle hover:bg-canvas hover:text-heading grid size-8 place-items-center rounded-full"
                >
                  {isDownloading ? <Spinner className="size-4" /> : <Download className="size-4" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
