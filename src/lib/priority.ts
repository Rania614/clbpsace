export const priorities = ['Low', 'Medium', 'High', 'Critical'] as const

export type Priority = (typeof priorities)[number]

/** The API returns priorities in lowercase in some responses ("medium"). */
export function toPriority(value: string | null | undefined): Priority {
  const match = priorities.find((priority) => priority.toLowerCase() === value?.toLowerCase())
  return match ?? 'Medium'
}
