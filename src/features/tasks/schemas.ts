import { z } from 'zod'
import { priorities } from '@/lib/priority'
import { taskStatuses } from './types'

const optionalId = z.string()

export const createTaskSchema = z.object({
  name: z.string().trim().min(2, 'Give the task a name').max(255),
  description: z.string().trim().max(2000),
  projectId: z.string().min(1, 'Choose a project'),
  teamId: optionalId,
  assigneeId: optionalId,
  priority: z.enum(priorities),
  status: z.enum(taskStatuses),
  dueDate: z.string(),
})

export type CreateTaskValues = z.infer<typeof createTaskSchema>
