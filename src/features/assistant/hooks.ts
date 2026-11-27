import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { getErrorMessage } from '@/lib/api/errors'
import { askAssistant } from './api'

export interface ChatTurn {
  id: number
  role: 'user' | 'assistant'
  text: string
  isError?: boolean
}

export function useAssistantChat(projectId?: number) {
  const [turns, setTurns] = useState<ChatTurn[]>([])

  const appendTurn = (turn: Omit<ChatTurn, 'id'>) =>
    setTurns((current) => [...current, { ...turn, id: current.length + 1 }])

  const mutation = useMutation({
    mutationFn: (query: string) => askAssistant(query, projectId),
    onMutate: (query) => appendTurn({ role: 'user', text: query }),
    onSuccess: (answer) => appendTurn({ role: 'assistant', text: answer }),
    onError: (error) =>
      appendTurn({ role: 'assistant', text: getErrorMessage(error), isError: true }),
  })

  return {
    turns,
    ask: mutation.mutate,
    isThinking: mutation.isPending,
  }
}
