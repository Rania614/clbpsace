import { useState } from 'react'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { useUpdateAttendance } from '../hooks'
import type { Participant } from '../types'

interface AttendanceListProps {
  meetingId: number
  participants: Participant[]
  canTrack: boolean
}

export function AttendanceList({ meetingId, participants, canTrack }: AttendanceListProps) {
  const updateAttendance = useUpdateAttendance(meetingId)
  const [attended, setAttended] = useState(
    () => new Set(participants.filter((person) => person.attended).map(({ id }) => id)),
  )

  const isDirty = participants.some((person) => person.attended !== attended.has(person.id))

  const toggle = (id: number) =>
    setAttended((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <section>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-heading font-semibold">
          Participants <span className="text-subtle font-normal">· {participants.length}</span>
        </h3>
        {canTrack && (
          <Button
            size="sm"
            disabled={!isDirty}
            isLoading={updateAttendance.isPending}
            onClick={() =>
              updateAttendance.mutate(
                participants.map(({ id }) => ({ user_id: id, attended: attended.has(id) })),
              )
            }
          >
            Save attendance
          </Button>
        )}
      </div>

      {participants.length === 0 ? (
        <p className="text-subtle text-sm">Nobody has been invited yet.</p>
      ) : (
        <ul className="divide-line-soft divide-y">
          {participants.map((person) => (
            <li key={person.id} className="flex items-center gap-3 py-2.5">
              <Avatar name={person.name} src={person.avatarUrl} size="sm" />
              <span className="min-w-0 flex-1">
                <span className="text-heading block truncate text-sm">{person.name}</span>
                <span className="text-subtle block truncate text-xs">
                  {person.jobTitle ?? person.email}
                </span>
              </span>
              {canTrack && (
                <Checkbox
                  label="Attended"
                  checked={attended.has(person.id)}
                  onChange={() => toggle(person.id)}
                  className="text-xs"
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
