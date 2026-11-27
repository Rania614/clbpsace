import { FileText } from 'lucide-react'
import { Link } from 'react-router'
import { PriorityBadge } from '@/components/PriorityBadge'
import type { ProjectRow } from '../types'
import { ProjectIcon } from './ProjectIcon'
import { ProjectStatusLabel } from './ProjectStatusLabel'

const columns = ['Project Name', 'Start Date', 'Deadline', 'Status', 'Files', 'Teams', 'Priority']

function TeamsSummary({ teams }: { teams: ProjectRow['teams'] }) {
  if (teams.length === 0) return <span className="text-muted">—</span>

  const [first, ...rest] = teams
  return (
    <span className="text-heading text-sm" title={teams.map(({ name }) => name).join(', ')}>
      {first.name}
      {rest.length > 0 && <span className="text-subtle"> +{rest.length}</span>}
    </span>
  )
}

function FilesCount({ count }: { count: number }) {
  return (
    <span className="text-heading inline-flex items-center gap-2 text-sm">
      <FileText className="text-warning-500 size-4" />
      {count} {count === 1 ? 'File' : 'Files'}
    </span>
  )
}

export function ProjectsTable({ projects }: { projects: ProjectRow[] }) {
  return (
    <>
      <table className="hidden w-full border-separate border-spacing-y-3 lg:table">
        <thead>
          <tr className="text-heading text-left text-base">
            {columns.map((column) => (
              <th key={column} scope="col" className="border-line border-b-2 px-2 pb-4 font-medium">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr
              key={project.id}
              className="bg-surface hover:shadow-card text-heading text-sm transition-shadow [&>td]:px-2 [&>td]:py-3 [&>td:first-child]:rounded-l-lg [&>td:last-child]:rounded-r-lg"
            >
              <td>
                <Link
                  to={`/projects/${project.id}`}
                  className="hover:text-primary-500 flex items-center gap-2 font-medium"
                >
                  <ProjectIcon id={project.id} />
                  {project.name}
                </Link>
              </td>
              <td>{project.startDate ?? '—'}</td>
              <td>{project.deadline ?? '—'}</td>
              <td>
                <ProjectStatusLabel status={project.status} />
              </td>
              <td>
                <FilesCount count={project.filesCount} />
              </td>
              <td>
                <TeamsSummary teams={project.teams} />
              </td>
              <td>
                <PriorityBadge priority={project.priority} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="space-y-3 lg:hidden">
        {projects.map((project) => (
          <li key={project.id}>
            <Link
              to={`/projects/${project.id}`}
              className="bg-surface shadow-card block rounded-2xl p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-heading flex min-w-0 items-center gap-2 font-medium">
                  <ProjectIcon id={project.id} />
                  <span className="truncate">{project.name}</span>
                </span>
                <PriorityBadge priority={project.priority} />
              </div>
              <dl className="text-subtle mt-4 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt>Start Date</dt>
                  <dd className="text-heading mt-0.5 text-sm">{project.startDate ?? '—'}</dd>
                </div>
                <div>
                  <dt>Deadline</dt>
                  <dd className="text-heading mt-0.5 text-sm">{project.deadline ?? '—'}</dd>
                </div>
              </dl>
              <div className="mt-4 flex items-center justify-between gap-3">
                <ProjectStatusLabel status={project.status} />
                <FilesCount count={project.filesCount} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
