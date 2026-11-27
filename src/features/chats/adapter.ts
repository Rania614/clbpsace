import type { ChatMessage } from './types'

export interface RawMessage {
  id: number
  message: string
  is_edited: boolean
  sender: { id: number; name: string; avatar_url: string | null }
  parent: { id: number; message: string; sender_name: string } | null
  created_at: string
}

export const toChatMessage = (raw: RawMessage): ChatMessage => ({
  id: raw.id,
  text: raw.message,
  isEdited: raw.is_edited,
  sender: { id: raw.sender.id, name: raw.sender.name, avatarUrl: raw.sender.avatar_url },
  replyTo: raw.parent
    ? { id: raw.parent.id, text: raw.parent.message, senderName: raw.parent.sender_name }
    : null,
  createdAt: raw.created_at,
})
