import { FileText } from 'lucide-react'
import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Pagination } from '@/components/ui/Pagination'
import { Skeleton } from '@/components/ui/Skeleton'
import { FileCard, useDownloadFile } from '@/features/files'
import { cn } from '@/lib/cn'
import { useUploadedFiles } from '../hooks'

export function UploadedFiles() {
  const [page, setPage] = useState(1)
  const files = useUploadedFiles(page)
  const download = useDownloadFile()

  if (files.isPending) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-20 rounded-xl" />
        ))}
      </div>
    )
  }

  if (files.isError) {
    return (
      <Card>
        <ErrorState error={files.error} onRetry={() => files.refetch()} />
      </Card>
    )
  }

  const { items, totalPages } = files.data

  if (items.length === 0) {
    return (
      <Card>
        <EmptyState
          icon={<FileText />}
          title="You haven’t uploaded any files"
          description="Files you add to projects and tasks will be listed here."
        />
      </Card>
    )
  }

  return (
    <>
      <ul
        className={cn(
          'grid gap-4 sm:grid-cols-2 xl:grid-cols-3',
          files.isPlaceholderData && 'opacity-60',
        )}
      >
        {items.map((file) => (
          <li key={file.id} className="min-w-0">
            <FileCard
              file={file}
              isDownloading={download.isPending && download.variables?.id === file.id}
              onDownload={() => download.mutate(file)}
            />
          </li>
        ))}
      </ul>
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </>
  )
}
