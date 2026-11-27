import { useParams } from 'react-router'
import { useProjectOptions } from '@/features/projects'
import { cn } from '@/lib/cn'
import { ChannelList } from '../components/ChannelList'
import { Conversation } from '../components/Conversation'

export function ChatsPage() {
  const params = useParams()
  const projectId = Number(params.projectId) || null
  const projects = useProjectOptions()
  const channel = projects.data?.find(({ id }) => id === projectId)
  const channelName = channel?.name ?? (projects.isPending ? 'Loading…' : 'Project chat')

  return (
    <div className="grid h-[calc(100dvh-72px-3rem)] gap-6 sm:h-[calc(100dvh-72px-4rem)] lg:grid-cols-[345px_minmax(0,1fr)]">
      <div className={cn('min-h-0', projectId && 'hidden lg:block')}>
        <ChannelList />
      </div>

      <div className={cn('min-h-0', !projectId && 'hidden lg:block')}>
        {projectId ? (
          <Conversation key={projectId} projectId={projectId} channelName={channelName} />
        ) : (
          <div className="text-heading grid h-full place-items-center text-2xl">Select Chat</div>
        )}
      </div>
    </div>
  )
}
