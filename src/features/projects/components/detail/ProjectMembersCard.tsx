import { UsersRound } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { Card, CardHeader, CardLink } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import type { ProjectMember } from '../../types'

export function ProjectMembersCard({ members }: { members: ProjectMember[] }) {
  return (
    <Card>
      <CardHeader title="Members" action={<CardLink to="teams">View teams</CardLink>} />
      {members.length === 0 ? (
        <EmptyState icon={<UsersRound />} title="No members added directly" />
      ) : (
        <ul className="space-y-4">
          {members.map((member) => (
            <li key={member.id} className="flex items-center gap-3">
              <Avatar name={member.name} src={member.avatarUrl} />
              <div className="min-w-0 flex-1">
                <p className="text-heading truncate text-sm">{member.name}</p>
                {member.jobTitle && (
                  <p className="text-subtle truncate text-xs">{member.jobTitle}</p>
                )}
              </div>
              <span className="bg-field text-subtle shrink-0 rounded-md px-2 py-0.5 text-[11px]">
                {member.role}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
