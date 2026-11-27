import { CalendarDays, Clock, FolderOpen, Trash2, UserRound } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { ErrorState } from '@/components/ui/ErrorState'
import { Modal } from '@/components/ui/Modal'
import { Skeleton } from '@/components/ui/Skeleton'
import { useAuth } from '@/features/auth'
import { formatTime } from '@/lib/format'
import { useDeleteMeeting, useMeeting } from '../hooks'
import { formatMeetingDate, getMeetingPhase } from '../timing'
import { AttendanceList } from './AttendanceList'
import { JoinButton } from './JoinButton'
import { MeetingPhaseBadge } from './MeetingPhaseBadge'
import { MeetingSummaryPanel } from './MeetingSummaryPanel'

interface MeetingDetailsModalProps {
  meetingId: number
  onClose: () => void
}

function Detail({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="text-body flex items-center gap-2 text-sm">
      <span className="text-subtle [&_svg]:size-4">{icon}</span>
      {children}
    </li>
  )
}

export function MeetingDetailsModal({ meetingId, onClose }: MeetingDetailsModalProps) {
  const { user } = useAuth()
  const meeting = useMeeting(meetingId)
  const deleteMeeting = useDeleteMeeting()
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  if (meeting.isPending || meeting.isError) {
    return (
      <Modal open onClose={onClose} title="Meeting Details">
        {meeting.isError ? (
          <ErrorState error={meeting.error} onRetry={() => meeting.refetch()} />
        ) : (
          <div className="space-y-4">
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-24" />
            <Skeleton className="h-40" />
          </div>
        )}
      </Modal>
    )
  }

  const data = meeting.data
  const phase = getMeetingPhase(data)
  const hasStarted = phase === 'live' || phase === 'ended'
  const isOwner = user?.id === data.creator?.id

  return (
    <>
      <Modal open onClose={onClose} title="Meeting Details">
        <div className="space-y-6">
          <header className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-heading min-w-0 text-xl font-semibold break-words">
                {data.title}
              </h3>
              <MeetingPhaseBadge phase={phase} />
            </div>
            {data.description && (
              <p className="text-body text-sm break-words whitespace-pre-line">
                {data.description}
              </p>
            )}
            <ul className="grid gap-2 sm:grid-cols-2">
              <Detail icon={<CalendarDays />}>{formatMeetingDate(data.date)}</Detail>
              <Detail icon={<Clock />}>
                {formatTime(data.startTime)} – {formatTime(data.endTime)}
              </Detail>
              {data.project && <Detail icon={<FolderOpen />}>{data.project.name}</Detail>}
              {data.creator && (
                <Detail icon={<UserRound />}>Organised by {data.creator.name}</Detail>
              )}
            </ul>
            <JoinButton link={data.link} phase={phase} className="h-10 px-5 text-sm" />
          </header>

          <AttendanceList
            key={data.participants.map(({ id, attended }) => `${id}:${attended}`).join()}
            meetingId={data.id}
            participants={data.participants}
            canTrack={hasStarted}
          />

          {phase !== 'cancelled' && (
            <MeetingSummaryPanel meetingId={data.id} canGenerate={hasStarted} />
          )}

          {isOwner && (
            <div className="border-line-soft flex justify-end border-t pt-4">
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<Trash2 className="size-4" />}
                className="text-danger-500 hover:text-danger-500"
                onClick={() => setConfirmingDelete(true)}
              >
                Delete meeting
              </Button>
            </div>
          )}
        </div>
      </Modal>

      <ConfirmDialog
        open={confirmingDelete}
        title="Delete meeting?"
        description={`“${data.title}” will be removed for everyone invited. This can’t be undone.`}
        isLoading={deleteMeeting.isPending}
        onCancel={() => setConfirmingDelete(false)}
        onConfirm={() =>
          deleteMeeting.mutate(data.id, {
            onSuccess: onClose,
            onSettled: () => setConfirmingDelete(false),
          })
        }
      />
    </>
  )
}
