import { z } from 'zod'
import { priorities } from '@/lib/priority'

export const createProjectSchema = z
  .object({
    name: z.string().trim().min(2, 'Give the project a name').max(255),
    description: z.string().trim().max(2000).optional(),
    priority: z.enum(priorities),
    start_date: z.string().optional(),
    deadline: z.string().optional(),
    teams: z.array(z.number()),
  })
  .refine(({ start_date, deadline }) => !start_date || !deadline || deadline >= start_date, {
    message: 'Deadline can’t be before the start date',
    path: ['deadline'],
  })

export type CreateProjectValues = z.infer<typeof createProjectSchema>
