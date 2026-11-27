import { FolderOpen, Plus } from 'lucide-react'
import { useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Pagination } from '@/components/ui/Pagination'
import { Skeleton } from '@/components/ui/Skeleton'
import { useDeleteFile, useDownloadFile, useProjectFiles, useUploadFiles } from '../hooks'
import type { FileItem } from '../types'
import { FileCard } from './FileCard'

const MAX_FILE_SIZE_MB = 20

function FileGridSkeleton({ count }: { count: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} className="h-[86px] rounded-xl" />
      ))}
    </div>
  )
}

export function ProjectFiles({ projectId }: { projectId: number }) {
  const [page, setPage] = useState(1)
  const [fileToDelete, setFileToDelete] = useState<FileItem | null>(null)
  const [uploadNotice, setUploadNotice] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const files = useProjectFiles(projectId, page)
  const upload = useUploadFiles(projectId)
  const remove = useDeleteFile()
  const download = useDownloadFile()

  const handleSelectFiles = (selected: FileList | null) => {
    if (!selected?.length) return
    const tooLarge = [...selected].filter((file) => file.size > MAX_FILE_SIZE_MB * 1024 * 1024)
    const accepted = [...selected].filter((file) => !tooLarge.includes(file))
    setUploadNotice(
      tooLarge.length > 0
        ? `Skipped files larger than ${MAX_FILE_SIZE_MB} MB: ${tooLarge.map(({ name }) => name).join(', ')}`
        : null,
    )
    if (accepted.length > 0) upload.mutate(accepted, { onSuccess: () => setPage(1) })
  }

  const renderCard = (file: FileItem) => (
    <FileCard
      key={file.id}
      file={file}
      isDownloading={download.isPending && download.variables?.id === file.id}
      onDownload={() => download.mutate(file)}
      onDelete={() => setFileToDelete(file)}
    />
  )

  const uploadButton = (
    <>
      <input
        ref={inputRef}
        type="file"
        multiple
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(event) => {
          handleSelectFiles(event.target.files)
          event.target.value = ''
        }}
      />
      <Button
        rightIcon={<Plus className="size-4" />}
        isLoading={upload.isPending}
        onClick={() => inputRef.current?.click()}
      >
        Upload File
      </Button>
    </>
  )

  if (files.isPending) {
    return (
      <div className="space-y-8">
        <FileGridSkeleton count={3} />
        <FileGridSkeleton count={6} />
      </div>
    )
  }

  if (files.isError) return <ErrorState error={files.error} onRetry={() => files.refetch()} />

  const { items, totalPages } = files.data
  const recent = page === 1 ? items.slice(0, 3) : []

  return (
    <div className="space-y-8">
      {recent.length > 0 && (
        <section>
          <h2 className="text-heading mb-4 text-2xl font-medium">Recent Files</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{recent.map(renderCard)}</div>
        </section>
      )}

      <section>
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-heading text-2xl font-medium">All Files</h2>
          {uploadButton}
        </header>
        {uploadNotice && <p className="text-danger-500 mb-3 text-xs">{uploadNotice}</p>}

        {items.length === 0 ? (
          <EmptyState
            icon={<FolderOpen />}
            title="No files yet"
            description={`Upload documents, designs or images up to ${MAX_FILE_SIZE_MB} MB each.`}
          />
        ) : (
          <div className={files.isPlaceholderData ? 'opacity-60 transition-opacity' : undefined}>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{items.map(renderCard)}</div>
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        )}
      </section>

      <ConfirmDialog
        open={fileToDelete !== null}
        title="Delete file?"
        description={`“${fileToDelete?.name}” will be removed from this project for everyone. This can’t be undone.`}
        isLoading={remove.isPending}
        onCancel={() => setFileToDelete(null)}
        onConfirm={() =>
          fileToDelete && remove.mutate(fileToDelete, { onSettled: () => setFileToDelete(null) })
        }
      />
    </div>
  )
}
