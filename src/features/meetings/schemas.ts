import { z } from 'zod'

function todayString() {
  const now = new Date()
  const offset = now.getTimezoneOffset() * 60_000
  return new Date(now.getTime() - offset).toISOString().slice(0, 10)
}

export const createMeetingSchema = z
  .object({
    title: z.string().trim().min(2, 'Give the meeting a title').max(255),
    description: z.string().trim().max(2000),
    projectId: z.string().min(1, 'Choose a project'),
    date: z
      .string()
      .min(1, 'Pick a date')
      .refine((value) => value >= todayString(), 'The date can’t be in the past'),
    startTime: z.string().min(1, 'Pick a start time'),
    endTime: z.string().min(1, 'Pick an end time'),
    link: z.union([z.literal(''), z.url('Enter a valid link')]),
    participants: z.array(z.number()).min(1, 'Invite at least one person'),
  })
  .refine(({ startTime, endTime }) => !startTime || !endTime || endTime > startTime, {
    path: ['endTime'],
    message: 'End time must be after the start time',
  })

export type CreateMeetingValues = z.infer<typeof createMeetingSchema>
