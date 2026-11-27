import { RefreshCw, TriangleAlert } from 'lucide-react'
import { getErrorMessage } from '@/lib/api/errors'
import { Button } from './Button'
import { EmptyState } from './EmptyState'

interface ErrorStateProps {
  error: unknown
  onRetry?: () => void
  className?: string
}

export function ErrorState({ error, onRetry, className }: ErrorStateProps) {
  return (
    <EmptyState
      icon={<TriangleAlert />}
      title="We couldn’t load this"
      description={getErrorMessage(error)}
      className={className}
      action={
        onRetry && (
          <Button
            variant="outline"
            size="sm"
            leftIcon={<RefreshCw className="size-3.5" />}
            onClick={onRetry}
          >
            Try again
          </Button>
        )
      }
    />
  )
}
