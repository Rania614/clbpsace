import { Check, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Avatar } from '@/components/ui/Avatar'
import { Spinner } from '@/components/ui/Spinner'
import { useProjectTeams } from '@/features/projects'
import { cn } from '@/lib/cn'

interface ParticipantsPickerProps {
  projectId: number
  value: number[]
  onChange: (ids: number[]) => void
  error?: string
}

export function ParticipantsPicker({ projectId, value, onChange, error }: ParticipantsPickerProps) {
  const teams = useProjectTeams(projectId)
  const [query, setQuery] = useState('')

  const members = useMemo(() => {
    const unique = new Map(
      (teams.data ?? []).flatMap((team) => team.members).map((member) => [member.id, member]),
    )
    return [...unique.values()].sort((a, b) => a.name.localeCompare(b.name))
  }, [teams.data])

  const term = query.trim().toLowerCase()
  const visible = term
    ? members.filter((member) => member.name.toLowerCase().includes(term))
    : members

  const selected = new Set(value)
  const toggle = (id: number) =>
    onChange(selected.has(id) ? value.filter((item) => item !== id) : [...value, id])

  const allSelected = members.length > 0 && members.every(({ id }) => selected.has(id))

  return (
    <fieldset>
      <div className="mb-2 flex items-center justify-between gap-3">
        <legend className="text-heading text-sm font-medium">
          Participants
          {value.length > 0 && <span className="text-subtle font-normal"> · {value.length}</span>}
        </legend>
        {members.length > 0 && (
          <button
            type="button"
            onClick={() => onChange(allSelected ? [] : members.map(({ id }) => id))}
            className="text-primary-500 text-xs font-medium hover:underline"
          >
            {allSelected ? 'Clear all' : 'Select all'}
          </button>
        )}
      </div>

      <div
        className={cn(
          'bg-canvas rounded-lg border',
          error ? 'border-danger-500' : 'border-line-strong',
        )}
      >
        {!projectId ? (
          <p className="text-subtle p-4 text-sm">Choose a project to see its members.</p>
        ) : teams.isPending ? (
          <div className="flex justify-center p-4">
            <Spinner />
          </div>
        ) : members.length === 0 ? (
          <p className="text-subtle p-4 text-sm">This project has no team members yet.</p>
        ) : (
          <>
            <label className="border-line flex items-center gap-2 border-b px-3">
              <Search className="text-subtle size-4" />
              <span className="sr-only">Search members</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search members"
                className="text-heading placeholder:text-subtle h-10 w-full bg-transparent text-sm outline-none"
              />
            </label>
            <ul className="max-h-52 overflow-y-auto p-1">
              {visible.map((member) => {
                const isSelected = selected.has(member.id)
                return (
                  <li key={member.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isSelected}
                      onClick={() => toggle(member.id)}
                      className="hover:bg-surface flex w-full items-center gap-3 rounded-md px-2 py-2 text-left"
                    >
                      <Avatar name={member.name} src={member.avatarUrl} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="text-heading block truncate text-sm">{member.name}</span>
                        <span className="text-subtle block truncate text-xs">{member.role}</span>
                      </span>
                      <span
                        className={cn(
                          'grid size-5 shrink-0 place-items-center rounded border',
                          isSelected
                            ? 'border-primary-500 bg-primary-500 text-white'
                            : 'border-line',
                        )}
                      >
                        {isSelected && <Check className="size-3.5" strokeWidth={3} />}
                      </span>
                    </button>
                  </li>
                )
              })}
              {visible.length === 0 && (
                <li className="text-subtle px-2 py-3 text-sm">No members match “{query}”.</li>
              )}
            </ul>
          </>
        )}
      </div>
      {error && <p className="text-danger-500 mt-1.5 text-xs">{error}</p>}
    </fieldset>
  )
}
