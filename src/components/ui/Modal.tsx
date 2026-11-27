import { X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  className?: string
}

export function Modal({ open, onClose, title, children, className }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
      aria-labelledby="modal-title"
      className={cn(
        'bg-surface shadow-pop m-auto w-[calc(100%-2rem)] max-w-[720px] rounded-3xl p-0 backdrop:bg-black/40',
        className,
      )}
    >
      {open && (
        <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:p-6">
          <header className="mb-6 flex items-center justify-between gap-4">
            <h2 id="modal-title" className="text-heading text-2xl font-medium">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="text-heading hover:bg-canvas grid size-9 place-items-center rounded-full"
            >
              <X className="size-5" />
            </button>
          </header>
          {children}
        </div>
      )}
    </dialog>
  )
}
